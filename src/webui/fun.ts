import { Router } from 'express';
import open from 'open';
import { PLUGIN_PATH, ReloadSavedata } from '../utils/EamuseIO';
import { ReloadExternalPlugins } from '../eamuse/ExternalPluginLoader';
import { Logger } from '../utils/Logger';

export const fun = Router();

fun.get('/open-plugins', async (req, res) => {
  if (req.ip == '127.0.0.1' || req.ip == '::1') {
    open(PLUGIN_PATH);
  }
  res.sendStatus(200);
});

fun.get('/ping', async (req, res) => {
  res.json('pong');
});

fun.get('/shutdown', async (req, res) => {
  process.exit(0);
});

fun.get('/reload-plugins', async (req, res) => {
  try {
    const result = ReloadExternalPlugins();
    res.json({ ok: true, ...result });
  } catch (err) {
    Logger.error(`Plugin reload failed: ${err}`);
    res.status(500).json({ ok: false, loaded: [], errors: [String(err)] });
  }
});

fun.get('/reload-savedata', async (req, res) => {
  try {
    const result = await ReloadSavedata();
    res.json(result);
  } catch (err) {
    Logger.error(`Savedata reload failed: ${err}`);
    res.status(500).json({ ok: false, reloaded: [], errors: [String(err)] });
  }
});
