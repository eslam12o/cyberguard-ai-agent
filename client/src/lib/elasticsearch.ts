/**
 * Elasticsearch Service
 * Handles all communication with Elasticsearch cluster
 */

const ENDPOINT = import.meta.env.VITE_ELASTICSEARCH_ENDPOINT;
const API_KEY = import.meta.env.VITE_ELASTICSEARCH_API_KEY;

interface ElasticsearchResponse<T> {
  took: number;
  timed_out: boolean;
  _shards: {
    total: number;
    successful: number;
    skipped: number;
    failed: number;
  };
  hits: {
    total: { value: number; relation: string };
    max_score: number | null;
    hits: Array<{
      _index: string;
      _id: string;
      _score: number;
      _source: T;
    }>;
  };
  aggregations?: Record<string, any>;
}

interface SecurityAlert {
  timestamp: string;
  event_type: string;
  source_ip: string;
  target_user: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  status: 'open' | 'resolved' | 'investigating';
  response_time_ms?: number;
}

class ElasticsearchService {
  private endpoint: string;
  private apiKey: string;

  constructor() {
    this.endpoint = ENDPOINT;
    this.apiKey = API_KEY;

    if (!this.endpoint || !this.apiKey) {
      console.warn('Elasticsearch credentials not configured');
    }
  }

  private getHeaders(): HeadersInit {
    return {
      'Content-Type': 'application/json',
      'Authorization': `ApiKey ${this.apiKey}`,
    };
  }

  /**
   * Execute an ES|QL query
   */
  async executeESQLQuery(query: string): Promise<any> {
    try {
      const response = await fetch(`${this.endpoint}/_query`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          query: query,
        }),
      });

      if (!response.ok) {
        throw new Error(`ES|QL query failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('ES|QL query error:', error);
      throw error;
    }
  }

  /**
   * Search for security alerts
   */
  async searchAlerts(
    timeRange: string = '24h',
    severity?: string
  ): Promise<SecurityAlert[]> {
    try {
      const query: any = {
        bool: {
          must: [
            {
              range: {
                timestamp: {
                  gte: `now-${timeRange}`,
                },
              },
            },
          ],
        },
      };

      if (severity) {
        query.bool.must.push({
          term: { severity },
        });
      }

      const response = await fetch(
        `${this.endpoint}/security-alerts/_search`,
        {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({
            query,
            size: 100,
            sort: [{ timestamp: { order: 'desc' } }],
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Search failed: ${response.statusText}`);
      }

      const data: ElasticsearchResponse<SecurityAlert> = await response.json();
      return data.hits.hits.map((hit) => hit._source);
    } catch (error) {
      console.error('Search alerts error:', error);
      return [];
    }
  }

  /**
   * Get incident statistics
   */
  async getIncidentStats(timeRange: string = '24h'): Promise<any> {
    try {
      const response = await fetch(
        `${this.endpoint}/security-alerts/_search`,
        {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({
            query: {
              range: {
                timestamp: {
                  gte: `now-${timeRange}`,
                },
              },
            },
            aggs: {
              by_severity: {
                terms: {
                  field: 'severity',
                  size: 10,
                },
              },
              by_type: {
                terms: {
                  field: 'event_type',
                  size: 10,
                },
              },
              by_hour: {
                date_histogram: {
                  field: 'timestamp',
                  fixed_interval: '1h',
                },
              },
              avg_response_time: {
                avg: {
                  field: 'response_time_ms',
                },
              },
            },
            size: 0,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Stats query failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Get stats error:', error);
      return null;
    }
  }

  /**
   * Create a new incident case
   */
  async createIncidentCase(
    title: string,
    description: string,
    severity: string,
    affectedSystems: string[]
  ): Promise<any> {
    try {
      const response = await fetch(
        `${this.endpoint}/incident-cases/_doc`,
        {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({
            title,
            description,
            severity,
            affected_systems: affectedSystems,
            created_at: new Date().toISOString(),
            status: 'open',
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Create case failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Create case error:', error);
      throw error;
    }
  }

  /**
   * Update incident status
   */
  async updateIncidentStatus(
    caseId: string,
    status: 'open' | 'investigating' | 'resolved'
  ): Promise<any> {
    try {
      const response = await fetch(
        `${this.endpoint}/incident-cases/_doc/${caseId}`,
        {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({
            doc: {
              status,
              updated_at: new Date().toISOString(),
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Update case failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Update case error:', error);
      throw error;
    }
  }

  /**
   * Search for similar incidents using vector search
   */
  async searchSimilarIncidents(
    description: string,
    limit: number = 5
  ): Promise<any[]> {
    try {
      const response = await fetch(
        `${this.endpoint}/incident-cases/_search`,
        {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({
            query: {
              match: {
                description: {
                  query: description,
                  fuzziness: 'AUTO',
                },
              },
            },
            size: limit,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Similar incidents search failed: ${response.statusText}`);
      }

      const data = await response.json();
      return data.hits.hits.map((hit: any) => hit._source);
    } catch (error) {
      console.error('Similar incidents search error:', error);
      return [];
    }
  }

  /**
   * Get response time trends
   */
  async getResponseTimeTrends(timeRange: string = '24h'): Promise<any> {
    try {
      const response = await fetch(
        `${this.endpoint}/security-alerts/_search`,
        {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({
            query: {
              range: {
                timestamp: {
                  gte: `now-${timeRange}`,
                },
              },
            },
            aggs: {
              response_time_by_hour: {
                date_histogram: {
                  field: 'timestamp',
                  fixed_interval: '1h',
                },
                aggs: {
                  avg_response: {
                    avg: {
                      field: 'response_time_ms',
                    },
                  },
                },
              },
            },
            size: 0,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Response time trends failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Response time trends error:', error);
      return null;
    }
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.endpoint}/_cluster/health`, {
        headers: this.getHeaders(),
      });
      return response.ok;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

export const elasticsearchService = new ElasticsearchService();
export type { SecurityAlert, ElasticsearchResponse };
