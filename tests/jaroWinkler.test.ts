import { jaroWinkler } from '../src';
import { approxEql } from './util';

describe('jaro-winkler', () => {
	test('should evaluate string similarity', () => {
		expect(approxEql(jaroWinkler('DIXON', 'DICKSONX'), 0.81333)).toBe(true);
		expect(approxEql(jaroWinkler('DWAYNE', 'DUANE'), 0.84)).toBe(true);
	});

	test('should handle exact matches', () => {
		expect(jaroWinkler('RICK', 'RICK')).toBe(1);
		expect(jaroWinkler('abc', 'abc')).toBe(1);
		expect(jaroWinkler('abcd', 'abcd')).toBe(1);
		expect(jaroWinkler('seddon', 'seddon')).toBe(1);
	});

	test('should handle total mis-matches', () => {
		expect(jaroWinkler('NOT', 'SAME')).toBe(0);
	});

	test('should handle partial mis-matches', () => {
		expect(approxEql(jaroWinkler('aaa', 'abcd'), 0.575)).toBe(true);
	});

	test('should only match characters within the Jaro window', () => {
		expect(jaroWinkler('ab', 'ba')).toBe(0);
		expect(jaroWinkler('abcd', 'cdab')).toBe(0);
		expect(approxEql(jaroWinkler('abcd', 'bacd'), 11 / 12)).toBe(true);
	});

	test('should limit the prefix bonus to four matching characters', () => {
		expect(approxEql(jaroWinkler('abcde', 'abcdx'), 0.92)).toBe(true);
		expect(approxEql(jaroWinkler('prefixlong', 'prefixlung'), 0.96)).toBe(true);
	});

	test('should handle transpositions', () => {
		expect(approxEql(jaroWinkler('MARTHA', 'MARHTA'), 0.96111)).toBe(true);
	});

	test('should handle transpositions regardless of string order', () => {
		expect(approxEql(jaroWinkler('class', 'clams'), 0.90666)).toBe(true);
		expect(approxEql(jaroWinkler('clams', 'class'), 0.90666)).toBe(true);
	});

	test('should handle one character strings', () => {
		expect(approxEql(jaroWinkler('O', 'O'), 1)).toBe(true);
		expect(approxEql(jaroWinkler('I', 'O'), 0)).toBe(true);
		expect(approxEql(jaroWinkler('O', 'OA'), 0.85)).toBe(true);
		expect(approxEql(jaroWinkler('AO', 'A'), 0.85)).toBe(true);
	});

	test('should handle two character strings', () => {
		expect(approxEql(jaroWinkler('OA', 'OA'), 1)).toBe(true);
		expect(approxEql(jaroWinkler('IA', 'OA'), 0.66666)).toBe(true);
	});
});
