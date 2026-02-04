
export interface Employee {
  id: string;
  nama: string;
  tanggal_lahir: string; // Format: YYYYMMDD
}

export enum AttendanceType {
  MASUK = 'MASUK',
  PULANG = 'PULANG'
}

export interface AttendanceRecord {
  id: string;
  karyawan_id: string;
  nama: string;
  tanggal: string; // YYYY-MM-DD
  jam: string; // HH:mm:ss
  jenis_absensi: AttendanceType;
  foto: string; // Base64 WebP
}

export type ViewState = 'REGISTRATION' | 'ATTENDANCE' | 'HISTORY' | 'LOGIN';
