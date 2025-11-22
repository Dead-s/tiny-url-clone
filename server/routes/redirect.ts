import { Router, Request, Response } from 'express';
import { supabase } from '../utils/db.js';
import { codeParamSchema } from '../utils/validators.js';

const router = Router();

router.get('/:code', async (req: Request, res: Response) => {
  try {
    const code = codeParamSchema.parse(req.params.code);

    const { data: link, error } = await supabase
      .from('links')
      .select('*')
      .eq('code', code)
      .maybeSingle();

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }

    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }

    const { error: updateError } = await supabase
      .from('links')
      .update({
        total_clicks: link.total_clicks + 1,
        last_clicked_at: new Date().toISOString()
      })
      .eq('code', code);

    if (updateError) {
      console.error('Failed to update click count:', updateError);
    }

    res.redirect(302, link.target_url);
  } catch (error) {
    console.error('Error in redirect:', error);
    if (error instanceof Error && error.message.includes('Invalid code format')) {
      return res.status(404).json({ error: 'Link not found' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
