/* eslint-disable import-x/no-extraneous-dependencies */

/**
 * @file Copies real-world CSS files to the public folder for the site to load
 *       dynamically at runtime.
 */

import {
  mkdirSync,
  writeFileSync
} from 'node:fs';
import { join } from 'node:path';

import getRealWorldCSS from 'real-world-css-libraries';

const __dirname = import.meta.dirname;

export const copyRealWorldToPublic = function () {
  const libraries = getRealWorldCSS(true);
  const publicPath = join(__dirname, '..', 'public');
  const realPath = join(publicPath, 'real');
  for (const library of libraries) {
    mkdirSync(realPath, { recursive: true });
    const contents = library.source + '\n';
    writeFileSync(join(realPath, library.fileName), contents);
  }
};
