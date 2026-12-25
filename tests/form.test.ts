import { afterEach, describe, expect, it, vi } from "vitest";
import { reactive } from "vue";
import { kurallar, useFormValidation } from "../composables/useFormValidation";

afterEach(() => { vi.useRealTimers(); });

describe("form kuralları", () => {
  it("boş alanı ve yalnızca boşluk yazılanı kabul etmez", () => {
    expect(kurallar.zorunlu()("", {})).not.toBeNull();
    expect(kurallar.zorunlu()("   ", {})).not.toBeNull();
    expect(kurallar.zorunlu()("Pınar", {})).toBeNull();
  });

  it("işaretlenmemiş onay kutusunu kabul etmez", () => {
    expect(kurallar.zorunlu()(false, {})).not.toBeNull();
    expect(kurallar.zorunlu()(true, {})).toBeNull();
  });

  it("e-posta biçimini kontrol eder", () => {
    expect(kurallar.eposta()("deneme@example.com", {})).toBeNull();
    expect(kurallar.eposta()("deneme@example", {})).not.toBeNull();
    expect(kurallar.eposta()("deneme.example.com", {})).not.toBeNull();
  });

  it("telefonu boşluklu da yazılsa tanır", () => {
    expect(kurallar.telefon()("0555 111 22 33", {})).toBeNull();
    expect(kurallar.telefon()("0212 111 22 33", {})).not.toBeNull();
  });

  it("ad alanında Türkçe harfleri kabul eder, rakamı etmez", () => {
    expect(kurallar.sadeceHarf()("Şule Çiğdem", {})).toBeNull();
    expect(kurallar.sadeceHarf()("Ali2", {})).not.toBeNull();
  });

  it("kart numarası 16, CVV 3 hane olmalı", () => {
    expect(kurallar.kartNumarasi()("4111 1111 1111 1111", {})).toBeNull();
    expect(kurallar.kartNumarasi()("4111", {})).not.toBeNull();
    expect(kurallar.cvv()("123", {})).toBeNull();
    expect(kurallar.cvv()("12", {})).not.toBeNull();
  });

  it("süresi geçmiş kartı kabul etmez", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 15)); // 15 Aralık 2026
    expect(kurallar.sonKullanma()("11/26", {})).not.toBeNull();
    expect(kurallar.sonKullanma()("12/26", {})).toBeNull();
    expect(kurallar.sonKullanma()("13/28", {})).not.toBeNull();
  });
});

describe("useFormValidation", () => {
  it("hataları alan alan yazar, düzelince siler", () => {
    const form = reactive({ sifre: "123", sifre2: "456" });
    const { hatalar, dogrula } = useFormValidation(form, {
      sifre: [kurallar.zorunlu(), kurallar.enAz(6)],
      sifre2: [kurallar.ayni("sifre")]
    });

    expect(dogrula()).toBe(false);
    expect(hatalar.sifre).toBe("En az 6 karakter olmalı.");
    expect(hatalar.sifre2).toBe("Şifreler aynı değil.");

    form.sifre = "deneme-123";
    form.sifre2 = "deneme-123";
    expect(dogrula()).toBe(true);
    expect(Object.keys(hatalar)).toHaveLength(0);
  });
});
