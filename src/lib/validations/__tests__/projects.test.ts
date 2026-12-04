import { describe, it, expect } from 'vitest';
import { projectFormSchema } from '../projects';

const validData = {
  name: 'Juan Pérez',
  email: 'juan@example.com',
  phone: '+5491123456789',
  address: 'Av. Siempre Viva 123',
  city: 'Buenos Aires',
  gymStyle: 'crossfit',
  budget: 'medium',
};

describe('projectFormSchema', () => {
  it('accepts valid data', () => {
    expect(projectFormSchema.safeParse(validData).success).toBe(true);
  });

  it('rejects missing name', () => {
    const result = projectFormSchema.safeParse({ ...validData, name: '' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid email', () => {
    const result = projectFormSchema.safeParse({ ...validData, email: 'not-an-email' });
    expect(result.success).toBe(false);
  });

  it('rejects short phone', () => {
    const result = projectFormSchema.safeParse({ ...validData, phone: '123' });
    expect(result.success).toBe(false);
  });

  it('rejects phone without international prefix (+)', () => {
    const result = projectFormSchema.safeParse({ ...validData, phone: '12345678' });
    expect(result.success).toBe(false);
  });

  it('rejects empty gymStyle', () => {
    const result = projectFormSchema.safeParse({ ...validData, gymStyle: '' });
    expect(result.success).toBe(false);
  });

  it('accepts empty budget (field removed from form)', () => {
    const result = projectFormSchema.safeParse({ ...validData, budget: '' });
    expect(result.success).toBe(true);
  });

  it('accepts payload without city/budget (campos opcionales)', () => {
    const { name, email, phone, address, gymStyle } = validData;
    expect(projectFormSchema.safeParse({ name, email, phone, address, gymStyle }).success).toBe(true);
  });

  it('accepts optional fields (squareMeters, requirements)', () => {
    const withOptional = { ...validData, squareMeters: '50', requirements: 'Equipo completo' };
    expect(projectFormSchema.safeParse(withOptional).success).toBe(true);
  });

  it('strips units from squareMeters', () => {
    expect(projectFormSchema.safeParse({ ...validData, squareMeters: '100m²' }).success).toBe(true);
  });

  it('rejects non-numeric and out-of-range squareMeters', () => {
    expect(projectFormSchema.safeParse({ ...validData, squareMeters: 'grande' }).success).toBe(false);
    expect(projectFormSchema.safeParse({ ...validData, squareMeters: '1500' }).success).toBe(false);
  });
});
