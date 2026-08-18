import { getQuestions, postQuestion, deleteQuestion, toggleLike } from "@/app/actions/forum";
import { getSession } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import Link from "next/link";
import { timeSince } from "@/lib/time";

export default async function ForumPage() {
  const questions = await getQuestions();
  const session = await getSession();

  return (
    <div className="max-w-2xl mx-auto py-6 sm:py-8 px-4 space-y-6 mb-24 md:mb-12">
      {/* ================= FORUM BANNER HEADER ================= */}
      <div className="bg-gradient-to-br from-[#1877F2] via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        {/* Background decorative circles */}
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zm-4 0h-2v2h2V9z" clipRule="evenodd" />
              </svg>
              Komunitas GadgetMarket
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Forum Diskusi & Tanya Jawab</h1>
            <p className="text-blue-100 text-xs sm:text-sm max-w-lg leading-relaxed">
              Tanyakan rekomendasi, bagikan tips, atau diskusikan info seputar gadget dan elektronik bersama komunitas.
            </p>
          </div>

          <div className="flex sm:flex-col items-start sm:items-end justify-between gap-2">
            <span className="bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-bold text-white border border-white/20">
              {questions.length} Topik Diskusi
            </span>
          </div>
        </div>
      </div>

      {/* ================= CREATE POST SECTION ================= */}
      {session ? (
        <div className="bg-white rounded-3xl shadow-xs border border-slate-200/80 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#1877F2] to-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
              {session.fullName ? session.fullName.charAt(0).toUpperCase() : session.username.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-bold text-slate-900 text-sm block truncate">
                {session.fullName || session.username}
              </span>
              <span className="text-xs text-slate-500">Mulai diskusi baru ke komunitas</span>
            </div>
          </div>

          <form action={postQuestion} className="space-y-3">
            <div className="relative">
              <textarea
                name="content"
                required
                rows={3}
                placeholder={`Apa yang ingin Anda tanyakan atau bagikan seputar gadget, ${session.fullName || session.username}?`}
                className="w-full bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 rounded-2xl p-4 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all resize-none placeholder:text-slate-400 leading-relaxed"
              />
            </div>
            
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="hidden sm:inline">💡 Tips: Gunakan bahasa yang sopan dan jelas</span>
              </div>
              <button 
                type="submit" 
                className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-xs hover:shadow-md cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
                Posting Diskusi
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-xs border border-slate-200/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">Ingin Bergabung dalam Diskusi?</h3>
            <p className="text-xs sm:text-sm text-slate-500">Masuk ke akun Anda untuk bertanya, berdiskusi, atau membalas pertanyaan.</p>
          </div>
          <Link 
            href="/login" 
            className="inline-flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all shadow-xs"
          >
            Masuk Sekarang
          </Link>
        </div>
      )}

      {/* ================= FORUM FEED ================= */}
      <div className="space-y-4">
        {questions.length === 0 ? (
          <div className="text-center py-12 px-4 bg-white rounded-3xl border border-dashed border-slate-200 shadow-xs space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#1877F2] flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-slate-800 text-base">Belum Ada Topik Diskusi</p>
              <p className="text-slate-500 text-xs sm:text-sm mt-0.5 max-w-sm mx-auto">Jadilah yang pertama membuat postingan pertanyaan atau diskusi gadget di komunitas!</p>
            </div>
          </div>
        ) : (
          questions.map((q: any) => {
            const hasLiked = q.likes.some((like: any) => like.pengguna_id === session?.userId);
            const authorInitials = q.pengguna.nama_lengkap
              ? q.pengguna.nama_lengkap
                  .split(" ")
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((w: string) => w[0].toUpperCase())
                  .join("")
              : "U";

            return (
              <div 
                key={q.id} 
                className="bg-white rounded-3xl shadow-xs border border-slate-200/80 hover:border-slate-300 hover:shadow-sm transition-all duration-200 overflow-hidden"
              >
                <div className="p-5 sm:p-6 space-y-3.5">
                  {/* Author Header Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-sm shadow-xs flex-shrink-0">
                        {authorInitials}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm sm:text-base leading-tight break-words">
                            {q.pengguna.nama_lengkap}
                          </span>
                          {q.pengguna.nama_pengguna === "admin" && (
                            <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Admin Resmi
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                          <span>@{q.pengguna.nama_pengguna}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {timeSince(q.dibuat_pada)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Author Edit/Delete Menu */}
                    {session?.userId === q.pengguna_id && (
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <Link 
                          href={`/forum/${q.id}/edit`} 
                          className="text-slate-400 hover:text-[#1877F2] p-1.5 hover:bg-blue-50 rounded-xl transition-all"
                          title="Edit Diskusi"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </Link>
                        <form action={async () => {
                          "use server";
                          await deleteQuestion(q.id);
                        }}>
                          <ConfirmButton 
                            confirmMessage="Apakah Anda yakin ingin menghapus postingan forum ini?" 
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

                  {/* Post Content */}
                  <Link href={`/forum/${q.id}`} className="block group">
                    <p className="text-slate-800 text-sm sm:text-base leading-relaxed break-words whitespace-pre-wrap group-hover:text-slate-900 transition-colors">
                      {q.isi_pertanyaan}
                    </p>
                  </Link>
                </div>

                {/* Interaction Action Bar */}
                <div className="border-t border-slate-100 bg-slate-50/50 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
                  <div className="flex items-center gap-2">
                    {/* Like Action */}
                    <form action={toggleLike.bind(null, q.id)}>
                      <button
                        type="submit"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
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
                        <span>{q._count.likes} Suka</span>
                      </button>
                    </form>

                    {/* Comment Link */}
                    <Link 
                      href={`/forum/${q.id}`} 
                      className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#1877F2] hover:bg-blue-50 px-3 py-1.5 rounded-xl transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span>{q._count.jawaban} Komentar</span>
                    </Link>
                  </div>

                  {/* Detail link button */}
                  <Link 
                    href={`/forum/${q.id}`} 
                    className="text-xs font-semibold text-[#1877F2] hover:text-blue-700 flex items-center gap-1 hover:underline"
                  >
                    Buka Diskusi
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
