import { getQuestion, updateQuestion } from "@/app/actions/forum";
import { getSession } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export default async function EditQuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const questionId = parseInt(resolvedParams.id, 10);
  
  if (isNaN(questionId)) {
    notFound();
  }

  const question = await getQuestion(questionId);
  const session = await getSession();

  if (!question || !session || question.pengguna_id !== session.userId) {
    redirect("/forum");
  }

  const updateQuestionWithId = updateQuestion.bind(null, questionId);

  const authorInitials = question.pengguna.nama_lengkap
    ? question.pengguna.nama_lengkap
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w: string) => w[0].toUpperCase())
        .join("")
    : "U";

  return (
    <div className="max-w-2xl mx-auto py-6 sm:py-8 px-4 space-y-6 mb-24 md:mb-12">
      <Link 
        href="/forum" 
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#1877F2] px-3 py-1.5 rounded-xl hover:bg-blue-50 transition-colors w-fit"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali ke Forum Diskusi
      </Link>

      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-2xs flex-shrink-0">
            {authorInitials}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Ubah Postingan Diskusi</h1>
            <p className="text-xs text-slate-500">Perbarui isi pertanyaan atau pesan diskusi Anda.</p>
          </div>
        </div>

        <form action={updateQuestionWithId} className="space-y-5">
          <div>
            <label htmlFor="content" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Isi Diskusi / Pertanyaan <span className="text-red-500">*</span>
            </label>
            <textarea 
              id="content"
              name="content" 
              required 
              rows={6} 
              defaultValue={question.isi_pertanyaan}
              className="w-full bg-slate-50/70 border border-slate-200 rounded-2xl p-4 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all resize-none placeholder:text-slate-400 leading-relaxed"
              placeholder="Tuliskan pertanyaan atau topik yang ingin dibahas..."
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <Link 
              href="/forum" 
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-5 rounded-xl text-sm transition-all"
            >
              Batal
            </Link>
            <ConfirmButton 
              confirmMessage="Simpan perubahan pada diskusi ini?" 
              className="bg-[#1877F2] hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all shadow-xs"
            >
              Simpan Perubahan
            </ConfirmButton>
          </div>
        </form>
      </div>
    </div>
  );
}
