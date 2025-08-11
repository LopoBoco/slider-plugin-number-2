import {convertPercentInValue, convertPixelInPercent, convertValueInPercent} from './calcUtils';

describe('Test calcUtils', () => {
  test('Should correctly convert value in percent within given range', () => {
    expect(convertValueInPercent(0, 100, 50)).toBe(50);
    expect(convertValueInPercent(-10, 100, 30)).toBeCloseTo(36.36, 2);
    expect(convertValueInPercent(-40, 100, 40)).toBeCloseTo(57.14, 2);
    expect(convertValueInPercent(0, 0, 0)).toBeNaN();

    expect(convertValueInPercent(-100, -50, -75)).toBeCloseTo(50, 2);
    expect(convertValueInPercent(0, 100, -10)).toBe(-10);
    expect(convertValueInPercent(0, 100, 150)).toBe(150);
  });

  test('Should correctly convert percent to value within given range', () => {
    expect(convertPercentInValue(0, 1000, 50)).toBe(500);
    expect(convertPercentInValue(-10, 100, 30)).toBeCloseTo(23, 1);
    expect(convertPercentInValue(-40, 100, 40)).toBeCloseTo(16, 1);

    expect(convertPercentInValue(-100,-50,25)).toBeCloseTo(-87.5,1);
    expect(convertPercentInValue(0,1000,-10)).toBe(-100);
  });

  test('Should correctly convert pixels to percent', () => {
    expect(convertPixelInPercent(1000, 50)).toBe(5);
    expect(convertPixelInPercent(100, 30)).toBe(30);
    expect(convertPixelInPercent(300, 10)).toBeCloseTo(3.33, 2);
    expect(convertPixelInPercent(200,-20)).toBeCloseTo(-10,2);
  });
});