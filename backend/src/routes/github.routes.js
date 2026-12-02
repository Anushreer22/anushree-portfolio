import { Router } from 'express';
import { getGitHubDashboardData } from '../controllers/github.controller.js';

const router = Router();

// GET /api/github/overview - cached GitHub profile, repos, activity, PRs, and calendar
router.get('/overview', getGitHubDashboardData);

export default router;
