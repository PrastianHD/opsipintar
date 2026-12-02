-- Jalankan sekali di SQL Editor Supabase sebelum menerapkan aplikasi.
BEGIN;

-- Identity mengisi produk lama sekaligus memberi nomor unik pada produk baru.
-- Nomor dapat melompat setelah transaksi gagal; nomor terhapus tidak dipakai ulang.
ALTER TABLE public.products
  ADD COLUMN product_number integer GENERATED ALWAYS AS IDENTITY (START WITH 1),
  ADD CONSTRAINT products_product_number_unique UNIQUE (product_number),
  ADD CONSTRAINT products_product_number_positive CHECK (product_number > 0);

-- Kode yang sudah dibagikan tidak boleh berubah saat produk diedit.
CREATE FUNCTION public.keep_product_number()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.product_number IS DISTINCT FROM OLD.product_number THEN
    RAISE EXCEPTION 'Kode produk tidak boleh diubah';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER products_keep_product_number
BEFORE UPDATE ON public.products
FOR EACH ROW EXECUTE FUNCTION public.keep_product_number();

COMMIT;
