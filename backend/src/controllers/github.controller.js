import { getGitHubOverview } from '../services/github.service.js';
import env from '../config/env.js';

export async function getGitHubDashboardData(req, res, next) {
  try {
    const username = env.GITHUB_USERNAME || 'Anushreer22';
    const data = await getGitHubOverview(username);
    res.json({
      success: true,
      data,
    });
  } catch (error) {
    if (error.rateLimited) {
      return res.status(429).json({
        success: false,
        error: 'GitHub API rate limit reached. Please retry later.',
        rateLimit: error.rateLimit || null,
      });
    }
    next(error);
  }
}
