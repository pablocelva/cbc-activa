import { describe, expect, it } from "vitest";
import {
  CONTACT_CHANNEL_LABELS,
  PARTICIPATION_MODALITY_LABELS,
  SENIORS_PAGE_SIZE,
  getConsentStatusMeta,
  getProfileStatusMeta,
} from "@/features/seniors/constants";

describe("features/seniors/constants", () => {
  it("expone un tamaño de página positivo", () => {
    expect(SENIORS_PAGE_SIZE).toBeGreaterThan(0);
  });

  it("retorna metadata conocida y fallback seguro para estado de perfil", () => {
    expect(getProfileStatusMeta("preliminary")).toEqual({
      label: "Preliminar",
      variant: "neutral",
    });
    expect(getProfileStatusMeta("pending_activation").variant).toBe("warning");
    expect(getProfileStatusMeta("active").variant).toBe("success");
    expect(getProfileStatusMeta("desconocido")).toEqual({
      label: "Inactivo",
      variant: "neutral",
    });
  });

  it("retorna metadata conocida y fallback seguro para consentimiento", () => {
    expect(getConsentStatusMeta("pending").variant).toBe("warning");
    expect(getConsentStatusMeta("granted").variant).toBe("success");
    expect(getConsentStatusMeta("revoked").variant).toBe("danger");
    expect(getConsentStatusMeta("desconocido")).toEqual({
      label: "Revocado",
      variant: "danger",
    });
  });

  it("incluye etiquetas en español para canales y modalidades", () => {
    expect(CONTACT_CHANNEL_LABELS.phone).toBe("Teléfono");
    expect(PARTICIPATION_MODALITY_LABELS.both).toBe("Ambas");
  });
});
