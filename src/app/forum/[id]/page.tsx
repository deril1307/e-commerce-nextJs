import { getQuestion, postAnswer, deleteAnswer, toggleLike, deleteQuestion } from "@/app/actions/forum";
import { getSession } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import Link from "next/link";
import { notFound } from "next/navigation";
import { timeSince } from "@/lib/time";

export default async function ForumDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const questionId = parseInt(resolvedParams.id, 10);

  if (isNaN(questionId)) {
    notFound();
  }

  const question = await getQuestion(questionId);
  const session = await getSession();

  if (!question) {
    notFound();
  }

  const postAnswerWithId = postAnswer.bind(null, questionId);
  const hasLiked = question.likes.some((like: any) => like.pengguna_id === session?.userId);

  const authorInitials = question.pengguna.nama_lengkap
    ? question.pengguna.nama_lengkap
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w: string) => w[0].toUpperCase())
        .join("")
    : "U";

  return (
    <div className="max-w-2xl mx-auto py-6 sm:py-8 px-4 space-y-5 mb-24 md:mb-12">
      {/* Back Button */}
      <Link 
        href="/forum" 
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#1877F2] px-3 py-1.5 rounded-xl hover:bg-blue-50 transition-colors w-fit"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali ke Forum Diskusi
      </Link>

      {/* ================= MAIN QUESTION CARD ================= */}
      <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
        <div className="p-6 sm:p-7 space-y-4">
          {/* Author info header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-base shadow-xs flex-shrink-0">
                {authorInitials}
              </div>
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-slate-900 text-base sm:text-lg leading-tight break-words">
                    {question.pengguna.nama_lengkap}
                  </span>
                  {question.pengguna.nama_pengguna === "admin" && (
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Admin Resmi
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span>@{question.pengguna.nama_pengguna}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {timeSince(question.dibuat_pada)}
                  </span>
                </div>
              </div>
            </div>

            {/* Author Actions */}
            {session?.userId === question.pengguna_id && (
              <div className="flex items-center gap-1 flex-shrink-0">
                <Link 
                  href={`/forum/${question.id}/edit`} 
                  className="text-slate-400 hover:text-[#1877F2] p-1.5 hover:bg-blue-50 rounded-xl transition-all"
                  title="Edit Diskusi"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </Link>
                <form action={async () => {
                  "use server";
                  await deleteQuestion(question.id);
                }}>
                  <ConfirmButton 
                    confirmMessage="Apakah Anda yakin ingin menghapus topik diskusi ini?" 
                    className="text-slate-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-xl transition-all"
                    title="Hapus Diskusi"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </ConfirmButton>
                </form>
              </div>
            )}
          </div>

          {/* Question text */}
          <div className="pt-2">
            <p className="text-slate-900 text-base sm:text-lg leading-relaxed break-words whitespace-pre-wrap">
              {question.isi_pertanyaan}
            </p>
          </div>
        </div>

        {/* Action bar */}
        <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-3 flex items-center justify-between text-xs sm:text-sm font-semibold">
          <div className="flex items-center gap-3">
            <form action={toggleLike.bind(null, question.id)}>
              <button
                type="submit"
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                  hasLiked 
                    ? "text-[#1877F2] bg-blue-100/70 hover:bg-blue-100 font-bold" 
                    : "text-slate-600 hover:text-[#1877F2] hover:bg-blue-50"
                }`}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-4 w-4 ${hasLiked ? "fill-current" : ""}`} 
                  fill={hasLiked ? "currentColor" : "none"} 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
                <span>{question._count.likes} Menyukai</span>
              </button>
            </form>

            <span className="text-slate-400">•</span>

            <span className="text-slate-600 flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#1877F2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              {question.jawaban.length} Komentar
            </span>
          </div>
        </div>
      </div>

      {/* ================= COMMENTS SECTION ================= */}
      <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
            Komentar & Jawaban
            <span className="text-xs font-semibold bg-blue-50 text-[#1877F2] px-2.5 py-0.5 rounded-full">
              {question.jawaban.length}
            </span>
          </h2>
        </div>

        {question.jawaban.length === 0 ? (
          <div className="text-center py-10 px-4 bg-slate-50/60 rounded-2xl border border-dashed border-slate-200 space-y-2">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-[#1877F2] flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="font-semibold text-slate-800 text-sm">Belum Ada Komentar</p>
            <p className="text-slate-500 text-xs">Jadilah yang pertama memberikan masukan, rekomendasi, atau jawaban!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {question.jawaban.map((answer: any) => {
              const replyInitials = answer.pengguna.nama_lengkap
                ? answer.pengguna.nama_lengkap
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((w: string) => w[0].toUpperCase())
                    .join("")
                : "U";

              return (
                <div key={answer.id} className="flex items-start gap-3 group">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-slate-200 to-slate-300 text-slate-700 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 shadow-2xs">
                    {replyInitials}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 transition-colors group-hover:border-slate-300">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                          {answer.pengguna.nama_lengkap}
                        </span>
                        <span className="text-[11px] text-slate-400 flex-shrink-0">
                          {timeSince(answer.dibuat_pada)}
                        </span>
                      </div>
                      <p className="text-slate-800 text-xs sm:text-sm leading-relaxed break-words whitespace-pre-wrap">
                        {answer.isi_jawaban}
                      </p>
                    </div>

                    {session?.userId === answer.pengguna_id && (
                      <div className="flex items-center justify-end px-2">
                        <form action={async () => {
                          "use server";
                          await deleteAnswer(answer.id);
                        }}>
                          <ConfirmButton 
                            confirmMessage="Hapus komentar ini?" 
                            className="text-[11px] font-semibold text-red-500 hover:text-red-700 hover:underline transition-colors cursor-pointer"
                          >
                            Hapus Komentar
                          </ConfirmButton>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ================= REPLY INPUT BAR ================= */}
      {session ? (
        <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs p-4 sm:p-5 sticky bottom-4 z-20">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#1877F2] to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-2xs flex-shrink-0 mt-0.5">
              {session.fullName ? session.fullName.charAt(0).toUpperCase() : session.username.charAt(0).toUpperCase()}
            </div>

            <form action={postAnswerWithId} className="flex-1 flex gap-2 min-w-0">
              <input
                type="text"
                name="content"
                required
                placeholder="Tulis balasan atau komentar Anda..."
                className="flex-1 min-w-0 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all placeholder:text-slate-400"
              />
              <button 
                type="submit"
                className="bg-[#1877F2] hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-2xl text-xs sm:text-sm transition-all shadow-xs hover:shadow-md flex items-center justify-center gap-1.5 flex-shrink-0 cursor-pointer"
              >
                <span className="hidden sm:inline">Kirim</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="text-center py-5 px-4 bg-slate-50 rounded-3xl border border-slate-200">
          <p className="text-xs text-slate-500 mb-2">Ingin ikut menanggapi atau menjawab?</p>
          <Link 
            href="/login" 
            className="inline-flex items-center gap-1 text-xs font-bold text-[#1877F2] hover:underline"
          >
            Masuk ke Akun Anda
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}
