import { appConfig } from "@/config/app";

export default function Home() {
  return (
    <section className="py-16">
      <h1 className="text-4xl font-bold">{appConfig.name}</h1>
      <p className="mt-3 max-w-prose text-muted">Ganti teks ini dengan penjelasan aplikasi atau portofolio Anda.</p>
    </section>
  );
}
