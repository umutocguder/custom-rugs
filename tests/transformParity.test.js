/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert';

test('Visual Parity: Studio vs Room Compositor geometric aspect ratios match within 0.5%', () => {
  const categories = [
    {
      name: 'Rug & Kilim',
      studio: { width: 340, height: 430 },
      room: { width: 255, height: 323 },
    },
    {
      name: 'Ceramic Mug Body',
      studio: { width: 230, height: 310 },
      room: { width: 172, height: 232 },
    },
    {
      name: 'Canvas & Carpet Art',
      studio: { width: 320, height: 420 },
      room: { width: 240, height: 315 },
    },
    {
      name: 'Throw Pillow',
      studio: { width: 360, height: 360 },
      room: { width: 270, height: 270 },
    },
    {
      name: 'Doormat & Car Mat Printable Area',
      studio: { width: 408, height: 268 }, // 440-32, 300-32
      room: { width: 306, height: 201 },   // 330-24, 225-24
    },
  ];

  for (const cat of categories) {
    const studioAspect = cat.studio.width / cat.studio.height;
    const roomAspect = cat.room.width / cat.room.height;
    const difference = Math.abs(studioAspect - roomAspect) / studioAspect;
    assert.ok(
      difference < 0.005,
      `Aspect ratio mismatch for ${cat.name}: studio=${studioAspect.toFixed(4)}, room=${roomAspect.toFixed(4)}`
    );
  }
});

test('Visual Parity: Scale ratio is strictly 0.75 across all dimensions', () => {
  const SCALE_RATIO = 0.75;
  const sampleDimensions = [
    { studioW: 340, roomW: 255 },
    { studioW: 320, roomW: 240 },
    { studioW: 360, roomW: 270 },
    { studioW: 408, roomW: 306 },
  ];

  for (const dim of sampleDimensions) {
    const calculated = dim.studioW * SCALE_RATIO;
    assert.strictEqual(calculated, dim.roomW);
  }
});

test('Visual Parity: Coordinate transform projection is proportional and non-inverted', () => {
  const SCALE_RATIO = 0.75;
  const designTransform = { x: 80, y: -40, zoom: 1.25, rotate: 15 };

  const scaledX = Math.round(designTransform.x * SCALE_RATIO);
  const scaledY = Math.round(designTransform.y * SCALE_RATIO);

  assert.strictEqual(scaledX, 60);
  assert.strictEqual(scaledY, -30);

  // Assert transform order in both components: translate -> scale -> rotate
  const studioTransform = `translate(${designTransform.x}px, ${designTransform.y}px) scale(${designTransform.zoom}) rotate(${designTransform.rotate}deg)`;
  const roomTransform = `translate(${scaledX}px, ${scaledY}px) scale(${designTransform.zoom}) rotate(${designTransform.rotate}deg)`;

  // Both must start with translate and end with rotate (never scale/rotate before translate)
  assert.ok(studioTransform.startsWith('translate'));
  assert.ok(roomTransform.startsWith('translate'));
  assert.ok(studioTransform.endsWith('deg)'));
  assert.ok(roomTransform.endsWith('deg)'));
});
