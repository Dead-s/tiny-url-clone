import { Router, Request, Response } from 'express';
import { supabase } from '../utils/db.js';
import { createLinkSchema, codeParamSchema, generateRandomCode } from '../utils/validators.js';
import type { Link, CreateLinkRequest } from '../types/index.js';

const router = Router();

router.post('/api/links', async (req: Request, res: Response) => {
  try {
    const validatedData = createLinkSchema.parse(req.body);
    let code = validatedData.code;

    if (!code) {
      let attempts = 0;
      const maxAttempts = 10;

      while (attempts < maxAttempts) {
        code = generateRandomCode();
        const { data: existing } = await supabase
          .from('links')
          .select('code')
          .eq('code', code)
          .maybeSingle();

        if (!existing) break;
        attempts++;
      }

      if (attempts === maxAttempts) {
        return res.status(500).json({ error: 'Failed to generate unique code' });
      }
    }

    const { data: existingLink } = await supabase
      .from('links')
      .select('code')
      .eq('code', code!)
      .maybeSingle();

    if (existingLink) {
      return res.status(409).json({
        error: 'Code already exists',
        message: `The code "${code}" is already in use. Please choose a different code.`
      });
    }

    const { data, error } = await supabase
      .from('links')
      .insert({
        code: code!,
        target_url: validatedData.target_url
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to create link' });
    }

    res.status(201).json(data);
  } catch (error) {
    console.error('Error creating link:', error);
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

router.get('/api/links', async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('links')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch links' });
    }

    res.json(data || []);
  } catch (error) {
    console.error('Error fetching links:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/api/links/:code', async (req: Request, res: Response) => {
  try {
    const code = codeParamSchema.parse(req.params.code);

    const { data, error } = await supabase
      .from('links')
      .select('*')
      .eq('code', code)
      .maybeSingle();

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch link' });
    }

    if (!data) {
      return res.status(404).json({ error: 'Link not found' });
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching link:', error);
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

router.delete('/api/links/:code', async (req: Request, res: Response) => {
  try {
    const code = codeParamSchema.parse(req.params.code);

    const { data: existingLink } = await supabase
      .from('links')
      .select('code')
      .eq('code', code)
      .maybeSingle();

    if (!existingLink) {
      return res.status(404).json({ error: 'Link not found' });
    }

    const { error } = await supabase
      .from('links')
      .delete()
      .eq('code', code);

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to delete link' });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting link:', error);
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

export default router;
