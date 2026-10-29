import { supabase, isLiveSupabase } from './supabase';
import { Certificate, CertificateAuditLog } from '../types/hrbp';

const STORAGE_CERTS_KEY = 'prohr_certificates_store';
const STORAGE_AUDIT_KEY = 'prohr_cert_audit_store';

// Initial demo seed data to ensure instant preview and verification testing
const INITIAL_DEMO_CERTS: Certificate[] = [
  {
    id: 'cert-101',
    user_id: 'usr-deepak-01',
    email: 'deepakwagh5252@gmail.com',
    full_name: 'Deepak Wagh',
    serial_number: 'PROHR-2025-0001',
    verify_hash: '9f83a4512b9845700a9821ef8902c40134567890abcdef1234567890abcdef12',
    issued_at: '2025-11-15T10:30:00.000Z',
    exam_score: 94,
    status: 'active',
    revoked_at: null,
    revoked_reason: null,
    pdf_url: null,
  },
  {
    id: 'cert-102',
    user_id: 'usr-priya-02',
    email: 'priya.sharma@tcs.com',
    full_name: 'Priya Sharma',
    serial_number: 'PROHR-2025-0002',
    verify_hash: '3a18b7654c091289de674312ab45091283746501928374650192837465019283',
    issued_at: '2025-12-01T14:15:00.000Z',
    exam_score: 88,
    status: 'active',
    revoked_at: null,
    revoked_reason: null,
    pdf_url: null,
  },
  {
    id: 'cert-103',
    user_id: 'usr-rajesh-03',
    email: 'rajesh.verma@sample.com',
    full_name: 'Rajesh Verma',
    serial_number: 'PROHR-2025-0003',
    verify_hash: 'c8712345ef019284756192837401928374650192837465019283746501928374',
    issued_at: '2026-01-10T09:00:00.000Z',
    exam_score: 54,
    status: 'revoked',
    revoked_at: '2026-01-20T11:45:00.000Z',
    revoked_reason: 'Integrity review: Plagiarism detected in executive submission',
    pdf_url: null,
  },
];

const INITIAL_AUDIT_LOGS: CertificateAuditLog[] = [
  {
    id: 'log-101',
    certificate_id: 'cert-101',
    action: 'issued',
    performed_by: 'system',
    performed_at: '2025-11-15T10:30:00.000Z',
    details: 'Auto-issued upon passing final exam and completing 30 days',
  },
  {
    id: 'log-102',
    certificate_id: 'cert-101',
    action: 'verified',
    performed_by: 'public',
    performed_at: '2025-11-20T16:22:10.000Z',
    details: 'Verification check via /verify?serial=PROHR-2025-0001',
  },
  {
    id: 'log-103',
    certificate_id: 'cert-103',
    action: 'revoked',
    performed_by: 'deepakwagh5252@gmail.com',
    performed_at: '2026-01-20T11:45:00.000Z',
    details: 'Integrity review: Plagiarism detected in executive submission',
  },
];

// LocalStorage helpers
function getLocalCertificates(): Certificate[] {
  try {
    const raw = localStorage.getItem(STORAGE_CERTS_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_CERTS_KEY, JSON.stringify(INITIAL_DEMO_CERTS));
      return INITIAL_DEMO_CERTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_DEMO_CERTS;
  }
}

function saveLocalCertificates(certs: Certificate[]): void {
  try {
    localStorage.setItem(STORAGE_CERTS_KEY, JSON.stringify(certs));
  } catch {}
}

function getLocalAuditLogs(): CertificateAuditLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_AUDIT_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_AUDIT_KEY, JSON.stringify(INITIAL_AUDIT_LOGS));
      return INITIAL_AUDIT_LOGS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_AUDIT_LOGS;
  }
}

function appendLocalAuditLog(log: CertificateAuditLog): void {
  try {
    const logs = getLocalAuditLogs();
    logs.unshift(log);
    localStorage.setItem(STORAGE_AUDIT_KEY, JSON.stringify(logs));
  } catch {}
}

/**
 * Computes SHA-256 hash using the Web Crypto API for tamper-evident verification.
 */
export async function computeVerifyHash(
  serialNumber: string,
  email: string,
  issuedAt: string
): Promise<string> {
  const payload = `${serialNumber}|${email.toLowerCase().trim()}|${issuedAt}`;
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const msgBuffer = new TextEncoder().encode(payload);
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (e) {
    console.warn('WebCrypto not available, using pseudo-hash', e);
  }

  // Fallback simple hash string if Web Crypto is unavailable in edge browser context
  let hash = 0;
  for (let i = 0; i < payload.length; i++) {
    const char = payload.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return `sha256_${Math.abs(hash).toString(16).padStart(16, '0')}${Date.now().toString(16)}`;
}

/**
 * Generates the next sequential serial number for the given year: PROHR-YYYY-NNNN
 */
export async function generateSerialNumber(year = new Date().getFullYear()): Promise<string> {
  const prefix = `PROHR-${year}-`;
  let maxSeq = 0;

  if (isLiveSupabase) {
    try {
      const { data } = await supabase
        .from('certificates')
        .select('serial_number')
        .ilike('serial_number', `${prefix}%`);

      if (data && data.length > 0) {
        data.forEach((row: { serial_number: string }) => {
          const parts = row.serial_number.split('-');
          if (parts.length === 3) {
            const seq = parseInt(parts[2], 10);
            if (!isNaN(seq) && seq > maxSeq) {
              maxSeq = seq;
            }
          }
        });
      }
    } catch {}
  }

  // Also verify against local store
  const localCerts = getLocalCertificates();
  localCerts.forEach((c) => {
    if (c.serial_number.startsWith(prefix)) {
      const parts = c.serial_number.split('-');
      if (parts.length === 3) {
        const seq = parseInt(parts[2], 10);
        if (!isNaN(seq) && seq > maxSeq) {
          maxSeq = seq;
        }
      }
    }
  });

  const nextSeq = maxSeq + 1;
  return `${prefix}${nextSeq.toString().padStart(4, '0')}`;
}

/**
 * Retrieves existing active certificate for a specific user/email if one already exists.
 */
export async function getCertificateForUser(
  userId?: string,
  email?: string
): Promise<Certificate | null> {
  if (!userId && !email) return null;

  // 1. Try Supabase
  if (isLiveSupabase) {
    try {
      let query = supabase.from('certificates').select('*');
      if (userId) {
        query = query.eq('user_id', userId);
      } else if (email) {
        query = query.eq('email', email.toLowerCase().trim());
      }

      const { data } = await query.order('issued_at', { ascending: false }).limit(1);
      if (data && data.length > 0) {
        return data[0] as Certificate;
      }
    } catch (err) {
      console.warn('Error querying certificates from Supabase:', err);
    }
  }

  // 2. Fallback to LocalStorage
  const localCerts = getLocalCertificates();
  const match = localCerts.find(
    (c) =>
      (userId && c.user_id === userId) ||
      (email && c.email.toLowerCase() === email.toLowerCase().trim())
  );

  return match || null;
}

/**
 * Issues a new certificate (or retrieves existing one to prevent duplicates).
 */
export async function issueCertificate(params: {
  userId: string;
  email: string;
  fullName: string;
  examScore: number;
  issuedBy?: string;
}): Promise<Certificate> {
  const { userId, email, fullName, examScore, issuedBy = 'system' } = params;

  // Check if an active certificate already exists
  const existing = await getCertificateForUser(userId, email);
  if (existing) {
    return existing;
  }

  const serialNumber = await generateSerialNumber();
  const issuedAt = new Date().toISOString();
  const verifyHash = await computeVerifyHash(serialNumber, email, issuedAt);

  const newCert: Certificate = {
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `cert-${Date.now()}`,
    user_id: userId,
    email: email.toLowerCase().trim(),
    full_name: fullName.trim(),
    serial_number: serialNumber,
    verify_hash: verifyHash,
    issued_at: issuedAt,
    exam_score: examScore,
    status: 'active',
    revoked_at: null,
    revoked_reason: null,
    pdf_url: null,
  };

  const auditEntry: CertificateAuditLog = {
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `log-${Date.now()}`,
    certificate_id: newCert.id,
    action: 'issued',
    performed_by: issuedBy,
    performed_at: issuedAt,
    details: `Issued to ${fullName} (${email}) with exam score ${examScore}/100`,
  };

  // 1. Supabase sync
  if (isLiveSupabase) {
    try {
      await supabase.from('certificates').insert([newCert]);
      await supabase.from('certificate_audit_log').insert([auditEntry]);
    } catch (err) {
      console.warn('Failed to insert certificate to Supabase, saving locally:', err);
    }
  }

  // 2. LocalStorage sync
  const localCerts = getLocalCertificates();
  localCerts.unshift(newCert);
  saveLocalCertificates(localCerts);
  appendLocalAuditLog(auditEntry);

  return newCert;
}

/**
 * Looks up certificate by serial number for public verification at /verify?serial=...
 */
export async function getCertificateBySerial(serialNumber: string): Promise<{
  certificate: Certificate | null;
  status: 'active' | 'revoked' | 'not_found';
}> {
  const cleaned = serialNumber.trim().toUpperCase();

  let cert: Certificate | null = null;

  if (isLiveSupabase) {
    try {
      const { data } = await supabase
        .from('certificates')
        .select('*')
        .eq('serial_number', cleaned)
        .limit(1);

      if (data && data.length > 0) {
        cert = data[0] as Certificate;
      }
    } catch (err) {
      console.warn('Supabase verify lookup failed, trying local:', err);
    }
  }

  if (!cert) {
    const localCerts = getLocalCertificates();
    cert = localCerts.find((c) => c.serial_number.toUpperCase() === cleaned) || null;
  }

  // Log verification attempt (non-blocking)
  const auditLog: CertificateAuditLog = {
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `log-${Date.now()}`,
    certificate_id: cert ? cert.id : '00000000-0000-0000-0000-000000000000',
    action: 'verified',
    performed_by: 'public',
    performed_at: new Date().toISOString(),
    details: `Lookup for serial number: ${cleaned} (Result: ${cert ? cert.status : 'not_found'})`,
  };

  if (isLiveSupabase && cert) {
    try {
      await supabase.from('certificate_audit_log').insert([auditLog]);
    } catch {}
  }
  appendLocalAuditLog(auditLog);

  if (!cert) {
    return { certificate: null, status: 'not_found' };
  }

  return {
    certificate: cert,
    status: cert.status,
  };
}

/**
 * Admin: Fetch all certificates
 */
export async function getAllCertificates(): Promise<Certificate[]> {
  if (isLiveSupabase) {
    try {
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .order('issued_at', { ascending: false });

      if (!error && data) {
        return data as Certificate[];
      }
    } catch {}
  }
  return getLocalCertificates();
}

/**
 * Admin: Revoke certificate
 */
export async function revokeCertificate(
  certId: string,
  reason: string,
  adminEmail = 'deepakwagh5252@gmail.com'
): Promise<boolean> {
  const now = new Date().toISOString();

  if (isLiveSupabase) {
    try {
      await supabase
        .from('certificates')
        .update({
          status: 'revoked',
          revoked_at: now,
          revoked_reason: reason,
        })
        .eq('id', certId);

      await supabase.from('certificate_audit_log').insert([
        {
          certificate_id: certId,
          action: 'revoked',
          performed_by: adminEmail,
          performed_at: now,
          details: reason,
        },
      ]);
    } catch (e) {
      console.warn('Supabase revoke failed:', e);
    }
  }

  // Local update
  const localCerts = getLocalCertificates();
  const updated = localCerts.map((c) =>
    c.id === certId
      ? { ...c, status: 'revoked' as const, revoked_at: now, revoked_reason: reason }
      : c
  );
  saveLocalCertificates(updated);

  appendLocalAuditLog({
    id: `log-${Date.now()}`,
    certificate_id: certId,
    action: 'revoked',
    performed_by: adminEmail,
    performed_at: now,
    details: reason,
  });

  return true;
}

/**
 * Admin: Reactivate revoked certificate
 */
export async function reactivateCertificate(
  certId: string,
  adminEmail = 'deepakwagh5252@gmail.com'
): Promise<boolean> {
  const now = new Date().toISOString();

  if (isLiveSupabase) {
    try {
      await supabase
        .from('certificates')
        .update({
          status: 'active',
          revoked_at: null,
          revoked_reason: null,
        })
        .eq('id', certId);

      await supabase.from('certificate_audit_log').insert([
        {
          certificate_id: certId,
          action: 'issued',
          performed_by: adminEmail,
          performed_at: now,
          details: 'Reactivated by administrator',
        },
      ]);
    } catch (e) {
      console.warn('Supabase reactivate failed:', e);
    }
  }

  const localCerts = getLocalCertificates();
  const updated = localCerts.map((c) =>
    c.id === certId
      ? { ...c, status: 'active' as const, revoked_at: null, revoked_reason: null }
      : c
  );
  saveLocalCertificates(updated);

  appendLocalAuditLog({
    id: `log-${Date.now()}`,
    certificate_id: certId,
    action: 'issued',
    performed_by: adminEmail,
    performed_at: now,
    details: 'Reactivated by administrator',
  });

  return true;
}

/**
 * Admin: Fetch audit logs for a certificate
 */
export async function getCertificateAuditLogs(certId?: string): Promise<CertificateAuditLog[]> {
  if (isLiveSupabase) {
    try {
      let query = supabase.from('certificate_audit_log').select('*');
      if (certId) {
        query = query.eq('certificate_id', certId);
      }
      const { data } = await query.order('performed_at', { ascending: false });
      if (data) return data as CertificateAuditLog[];
    } catch {}
  }

  const logs = getLocalAuditLogs();
  if (certId) {
    return logs.filter((l) => l.certificate_id === certId);
  }
  return logs;
}

/**
 * Admin: Batch issue certificates via CSV data
 */
export async function batchIssueCertificates(
  rows: Array<{ email: string; full_name: string; exam_score?: number }>,
  adminEmail = 'deepakwagh5252@gmail.com'
): Promise<{ issued: number; errors: number; details: string[] }> {
  let issuedCount = 0;
  let errorCount = 0;
  const details: string[] = [];

  for (const row of rows) {
    if (!row.email || !row.full_name) {
      errorCount++;
      details.push(`Skipped row: Missing email or full name (${JSON.stringify(row)})`);
      continue;
    }

    try {
      const score = typeof row.exam_score === 'number' && !isNaN(row.exam_score) ? row.exam_score : 80;
      const cert = await issueCertificate({
        userId: `batch-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        email: row.email,
        fullName: row.full_name,
        examScore: score,
        issuedBy: adminEmail,
      });

      issuedCount++;
      details.push(`Issued ${cert.serial_number} to ${cert.full_name} (${cert.email})`);
    } catch (err: any) {
      errorCount++;
      details.push(`Failed for ${row.email}: ${err?.message || 'Unknown error'}`);
    }
  }

  return {
    issued: issuedCount,
    errors: errorCount,
    details,
  };
}
