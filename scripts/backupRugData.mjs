/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { createRugBackup, verifyRugBackupIntegrity } from '../src/lib/backupService.js';

try {
  const meta = createRugBackup();
  const isValid = verifyRugBackupIntegrity();
  console.log(`[Custom Rugs Backup Success] File: ${meta.backupFile}, Products: ${meta.productsCount}, Dealers: ${meta.dealersCount}, Size: ${meta.fileSize} bytes, Verified: ${isValid}`);
} catch (err) {
  console.error('[Custom Rugs Backup Error]:', err.message);
  process.exit(1);
}
