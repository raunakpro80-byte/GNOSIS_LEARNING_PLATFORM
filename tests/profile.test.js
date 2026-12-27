import test from 'node:test';
import assert from 'node:assert/strict';
import { readAcademicDetails, withAcademicDetails } from '../src/features/profile/academicDetails.js';

test('legacy academic details migrate and edited selections survive serialization', () => {
  const original = { name: 'Raunak', targetExam: 'JEE Advanced 2027', subTarget: 'CBSE Class 11', academicClass: 'Class 11 PCMB' };
  const details = readAcademicDetails(original);
  assert.deepEqual(details, { examination: 'JEE Advanced', examYear: '2027', board: 'CBSE', grade: 'Class 11', stream: 'PCMB' });
  const saved = JSON.parse(JSON.stringify(withAcademicDetails(original, { ...details, examination: 'NEET UG', examYear: '2028', grade: 'Class 12', stream: 'PCB' })));
  assert.equal(saved.targetExam, 'NEET UG 2028');
  assert.equal(saved.subTarget, 'CBSE Class 12');
  assert.equal(saved.academicClass, 'Class 12 PCB');
  assert.equal(saved.streamTrack, 'PCB Track');
  assert.equal(saved.name, 'Raunak');
  assert.equal(readAcademicDetails(saved).stream, 'PCB');
});

test('custom legacy targets are retained and cleared selections stay cleared', () => {
  const original = { targetExam: 'Custom Entrance 2035', subTarget: 'UP Board Class 12', academicClass: 'Class 12 PCM' };
  const details = readAcademicDetails(original);
  assert.equal(details.examination, 'Custom Entrance');
  assert.equal(details.board, 'UP Board');
  const saved = withAcademicDetails(original, { ...details, board: '', stream: '', examination: '', examYear: '' });
  assert.equal(readAcademicDetails(saved).board, '');
  assert.equal(saved.targetExam, '');
  assert.equal(saved.streamTrack, '');
});
