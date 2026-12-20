export interface CvPrivateFields {
  showPrivate: boolean;
  phone: string | null;
  address: string | null;
  city: string | null;
  email: string | null;
  birthdate: string | null;
  birthplace: string | null;
  vcaNumber: string | null;
}

/**
 * Reads private CV contact/certificate details strictly on the server
 * and ONLY when CV_INCLUDE_PRIVATE === "true" (e.g. via `npm run dev:cv`).
 */
export function getCvPrivateFields(): CvPrivateFields {
  const showPrivate = process.env.CV_INCLUDE_PRIVATE === "true";

  const pick = (key: string): string | null => {
    if (!showPrivate) return null;
    const value = process.env[key]?.trim();
    return value ? value : null;
  };

  return {
    showPrivate,
    phone: pick("CV_PHONE"),
    address: pick("CV_ADDRESS"),
    city: pick("CV_CITY"),
    email: pick("CV_EMAIL"),
    birthdate: pick("CV_BIRTHDATE"),
    birthplace: pick("CV_BIRTHPLACE"),
    vcaNumber: pick("CV_VCA_NUMBER"),
  };
}
