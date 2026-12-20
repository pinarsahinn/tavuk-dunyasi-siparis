// =========================================================
// useDebounce — değer değiştikten "bekleme" ms sonra güncellenen kopya
// Arama kutusunda her tuşta API'ye istek atmamak için kullanılır.
// Kullanım: const gecikmeli = useDebounce(aranan, 300)
// =========================================================
export function useDebounce<T>(kaynak: Ref<T>, bekleme = 300): Ref<T> {
  const sonuc = ref(kaynak.value) as Ref<T>;
  let zamanlayici: ReturnType<typeof setTimeout> | undefined;

  watch(kaynak, yeni => {
    clearTimeout(zamanlayici);
    zamanlayici = setTimeout(() => { sonuc.value = yeni; }, bekleme);
  });

  onScopeDispose(() => clearTimeout(zamanlayici));
  return sonuc;
}
