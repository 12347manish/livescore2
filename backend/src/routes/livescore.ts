import { Router, Request, Response } from 'express';
import { sportmonksService } from '../services/sportmonksService';

const router = Router();

// Get live matches
router.get('/matches', async (req: Request, res: Response) => {
  try {
    const matches = await sportmonksService.getLiveMatches();
    res.json({
      success: true,
      data: matches,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch matches'
    });
  }
});

// Get specific match details
router.get('/match/:matchId', async (req: Request, res: Response) => {
  try {
    const { matchId } = req.params;
    const match = await sportmonksService.getMatchDetails(parseInt(matchId));
    
    if (!match) {
      return res.status(404).json({
        success: false,
        error: 'Match not found'
      });
    }

    res.json({
      success: true,
      data: match,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch match'
    });
  }
});

// Get RCB vs SRH match
router.get('/rcb-vs-srh', async (req: Request, res: Response) => {
  try {
    const match = await sportmonksService.searchRCBVsSRHMatch();
    
    if (!match) {
      return res.status(404).json({
        success: false,
        error: 'RCB vs SRH match not found'
      });
    }

    res.json({
      success: true,
      data: match,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch RCB vs SRH match'
    });
  }
});

// Get team information
router.get('/teams/:teamName', async (req: Request, res: Response) => {
  try {
    const { teamName } = req.params;
    const team = await sportmonksService.getTeamByName(teamName);
    
    if (!team) {
      return res.status(404).json({
        success: false,
        error: `Team ${teamName} not found`
      });
    }

    res.json({
      success: true,
      data: team,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch team'
    });
  }
});

// Clear cache
router.post('/cache/clear', (req: Request, res: Response) => {
  try {
    sportmonksService.clearCache();
    res.json({
      success: true,
      message: 'Cache cleared successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to clear cache'
    });
  }
});

export default router;