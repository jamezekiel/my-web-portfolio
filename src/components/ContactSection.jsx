  return (
    <section
      id="Contact"
      className="mx-auto max-w-7xl px-4 py-16 font-mono sm:px-10 md:py-24"
    >
      <p className="text-center text-xs tracking-widest text-gray-500">
        // SECTION_03 :: ESTABLISH_CONNECTION
      </p>
      <h2 className="mt-2 text-center text-3xl font-extrabold tracking-tight text-gray-100 sm:text-5xl md:text-6xl">
        <AsciiText text="[ CONTACT_&_FEED ]" />
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* LEFT SIDE: GLASS CONTACT FORM */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/4 p-5 shadow-2xl backdrop-blur-2xl sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              &gt; SEND_A_MESSAGE
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
              // Have a project idea or want to collaborate? Transmit a direct message below.
            </p>

            <form
              onSubmit={handleContactSubmit}
              className="mt-6 flex flex-col gap-4"
            >
              <input
                type="text"
                name="name"
                required
                placeholder="> ENTER_NAME..."
                className="w-full min-w-0 rounded-xl border border-white/15 bg-white/4 px-4 py-3 text-sm text-white placeholder-gray-500 backdrop-blur-md outline-none transition focus:border-white/50 focus:bg-white/7"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="> ENTER_EMAIL..."
                className="w-full min-w-0 rounded-xl border border-white/15 bg-white/4 px-4 py-3 text-sm text-white placeholder-gray-500 backdrop-blur-md outline-none transition focus:border-white/50 focus:bg-white/7"
              />

              <textarea
                name="message"
                rows="5"
                required
                placeholder="> WRITE_PAYLOAD..."
                className="w-full min-w-0 resize-none rounded-xl border border-white/15 bg-white/4 px-4 py-3 text-sm text-white placeholder-gray-500 backdrop-blur-md outline-none transition focus:border-white/50 focus:bg-white/7"
              ></textarea>

              <button
                type="submit"
                disabled={isSending}
                className="mt-2 w-full cursor-pointer rounded-xl bg-white px-6 py-3 text-sm font-bold tracking-widest text-black shadow-lg transition active:scale-95 hover:bg-gray-200 disabled:opacity-50"
              >
                {isSending ? "[TRANSMITTING...]" : "[EXECUTE_SEND]"}
              </button>

              {formStatus && (
                <p className="mt-2 text-center text-xs text-gray-300">
                  {formStatus}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* RIGHT SIDE: GLASS LIVE PUBLIC COMMENTS */}
        <div className="flex flex-col rounded-2xl border border-white/15 bg-white/4 p-5 shadow-2xl backdrop-blur-2xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              &gt; LIVE_COMMENTS
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-gray-200 backdrop-blur-md">
                <span className="size-2 animate-pulse rounded-full bg-green-400"></span>
                [{visibleComments.length}_LOGS]
              </span>

              <AdminControls isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
            </div>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
            // Leave a public log below. Your feedback helps improve the system.
          </p>

          <form onSubmit={handlePostComment} className="mt-5 flex flex-col gap-3">
            <input
              type="text"
              required
              maxLength={30}
              value={viewerName}
              onChange={(e) => setViewerName(e.target.value)}
              placeholder="> USER_ALIAS..."
              className="w-full min-w-0 rounded-xl border border-white/15 bg-white/4 px-4 py-2.5 text-sm text-white placeholder-gray-500 backdrop-blur-md outline-none transition focus:border-white/50 focus:bg-white/7"
            />

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                required
                maxLength={200}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="> APPEND_COMMENT..."
                className="w-full min-w-0 flex-1 rounded-xl border border-white/15 bg-white/4 px-4 py-2.5 text-sm text-white placeholder-gray-500 backdrop-blur-md outline-none transition focus:border-white/50 focus:bg-white/7"
              />
              <button
                type="submit"
                disabled={isPosting}
                className="w-full shrink-0 cursor-pointer rounded-xl bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-black shadow-lg transition active:scale-95 hover:bg-gray-200 disabled:opacity-50 sm:w-auto"
              >
                {isPosting ? "[...]" : "[POST]"}
              </button>
            </div>
          </form>

          {/* Glass Comment Items */}
          <div className="mt-6 flex max-h-80 flex-col gap-3 overflow-y-auto pr-1">
            {visibleComments.length === 0 ? (
              <p className="py-8 text-center text-xs text-gray-500">
                [NO_LOGS_FOUND :: BE_THE_FIRST_TO_POST]
              </p>
            ) : (
              visibleComments.map((item) => (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between gap-3 rounded-xl border p-4 backdrop-blur-xl transition sm:flex-row sm:items-start sm:gap-4 ${
                    item.hidden
                      ? "border-yellow-500/40 bg-yellow-500/4 opacity-65"
                      : "border-white/10 bg-white/4"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-white">
                        @{item.name}
                      </p>
                      {isAdmin && item.hidden && (
                        <span className="rounded border border-yellow-500/50 bg-yellow-500/20 px-2 py-0.5 text-xs font-semibold text-yellow-300">
                          [HIDDEN]
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 wrap-break-word text-xs leading-relaxed text-gray-200 sm:text-sm">
                      &gt; {item.message}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleVote(item.id, "like")}
                      aria-label="Like comment"
                      className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-bold backdrop-blur-md transition active:scale-95 ${
                        voted[item.id] === "like"
                          ? "border-white bg-white text-black"
                          : "border-white/15 bg-white/5 text-gray-300 hover:border-white/40"
                      }`}
                    >
                      [+{item.likes || 0}]
                    </button>

                    <button
                      type="button"
                      onClick={() => handleVote(item.id, "dislike")}
                      aria-label="Dislike comment"
                      className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-bold backdrop-blur-md transition active:scale-95 ${
                        voted[item.id] === "dislike"
                          ? "border-white bg-white text-black"
                          : "border-white/15 bg-white/5 text-gray-300 hover:border-white/40"
                      }`}
                    >
                      [-{item.dislikes || 0}]
                    </button>

                    {isAdmin && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleToggleHide(item.id, item.hidden)}
                          className="cursor-pointer rounded-md border border-yellow-500/50 bg-yellow-500/20 px-2.5 py-1 text-xs font-bold text-yellow-300 transition active:scale-95 hover:bg-yellow-500 hover:text-black"
                        >
                          {item.hidden ? "[UNHIDE]" : "[HIDE]"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteComment(item.id)}
                          className="cursor-pointer rounded-md border border-red-500/50 bg-red-500/20 px-2.5 py-1 text-xs font-bold text-red-400 transition active:scale-95 hover:bg-red-600 hover:text-white"
                        >
                          [DEL]
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
