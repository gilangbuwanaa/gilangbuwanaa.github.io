import Link from "next/link";
export default function NotFound() {
  return (
    <p className="py-10">
      Halaman tidak ditemukan.{" "}
      <Link href="/" className="text-primary underline">
        Kembali ke beranda
      </Link>
    </p>
  );
}
