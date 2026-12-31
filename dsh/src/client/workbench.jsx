import { React } from './react.js';
import { Icon } from './icons.jsx';
import { formatTemplate, getCopy } from './copy.js';
import {
  formatClock,
  formatCount,
  formatDateTime,
  formatRelativeTime,
} from './helpers.js';
import { PluginStyles, useStoreState, useTick } from './common.jsx';
import { SettingsSheet } from './settings.jsx';
import { CONTENT_TYPES, filterFeedItems } from './store.js';

const QUICK_QUESTIONS = ['quickSummary', 'quickWhy', 'quickFacts'];
const QUICK_ASK = {
  quickSummary: 'quickQuestionSummary',
  quickWhy: 'quickQuestionWhy',
  quickFacts: 'quickQuestionFacts',
};
const COVER_BASE = '/dsh-my-toutiao/cover?id=';
const VIDEO_BASE = '/dsh-my-toutiao/video?id=';

function processState(account, feed) {
  if (account.status === 'loading') return 'running';
  if (account.status === 'error') return 'error';
  if (account.status === 'idle') return 'waiting';
  return 'done';
}

function processRowState(icon, title, detail, state, c) {
  const label = state === 'done'
    ? c.processDone
    : state === 'running'
      ? c.processRunning
      : state === 'error'
        ? c.processError
        : c.processWaiting;
  return (
    <div className="tt-proc-row">
      <span className="tt-proc-icon"><Icon name={icon} size={14} /></span>
      <span className="tt-proc-title">{title}</span>
      <span className="tt-proc-detail" title={detail}>{detail}</span>
      <span className={`tt-proc-state is-${state}`}>
        {state === 'running' ? <span className="tt-spinner" /> : null}
        {state === 'done' ? <span className="tt-check"><Icon name="check" size={10} /></span> : null}
        {state === 'error' ? <span className="tt-proc-error-dot" /> : null}
        <span>{label}</span>
      </span>
    </div>
  );
}

function GoalCard({ c }) {
  return (
    <section className="tt-goal" aria-label={c.goalAria}>
      <div className="tt-eyebrow">{c.goalEyebrow}</div>
      <h1 className="tt-goal-title">{c.goalTitle}</h1>
      <p className="tt-goal-body">{c.goalBody}</p>
    </section>
  );
}

function ProcessRows({ state, c, now }) {
  const { account, feed, selectedItem, selectedStale } = state;
  const accountState = processState(account, feed);
  const accountDetail = account.status === 'loading'
    ? c.loadingStatus
    : account.loggedIn
      ? `${c.goalAccountLogged}${account.cookieCount ? ` · ${account.cookieCount}` : ''}`
      : c.goalAccountGuest;
  const feedState = feed.status === 'loading' || feed.status === 'refreshing'
    ? 'running'
    : feed.error
      ? 'error'
      : feed.status === 'ready'
        ? 'done'
        : 'waiting';
  let feedDetail = c.goalFeedPending;
  if (feedState === 'running') feedDetail = c.goalFeedLoading;
  else if (feedState === 'error') feedDetail = feed.error || c.goalFeedError;
  else if (feedState === 'done') {
    feedDetail = formatTemplate(c.goalFeedDone, { count: feed.items.length });
    if (feed.fetchedAt) feedDetail += ` · ${formatRelativeTime(feed.fetchedAt, now, state.lang)}`;
  }
  const detailState = selectedItem ? 'done' : 'waiting';
  const detailText = selectedItem
    ? (selectedStale ? c.goalDetailStale : c.goalDetailDone)
    : c.goalDetailWaiting;
  return (
    <div className="tt-process" role="list" aria-label={c.leftPaneLabel}>
      {processRowState('key', c.agentProcessAccount, accountDetail, accountState, c)}
      {processRowState('stream', c.agentProcessFeed, feedDetail, feedState, c)}
      {processRowState('news', c.agentProcessDetail, detailText, detailState, c)}
    </div>
  );
}

function AgentEmpty({ c }) {
  return (
    <div className="tt-agent-empty">
      <div className="tt-agent-empty-icon"><Icon name="news" size={22} /></div>
      <div className="tt-agent-empty-title">{c.emptyTitle}</div>
      <p className="tt-agent-empty-body">{c.emptyBody}</p>
      <div className="tt-agent-empty-hint">
        <Icon name="arrowRight" size={13} />
        <span>{c.emptyHint}</span>
      </div>
    </div>
  );
}

function CopyButton({ text, c }) {
  const { useEffect, useRef, useState } = React;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);
  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(String(text ?? ''));
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        setCopied(false);
      }, 1500);
    } catch {
      /* Clipboard permission is optional. */
    }
  };
  return (
    <button type="button" className="tt-ghost-btn" onClick={copy} title={c.analysisCopy}>
      <Icon name={copied ? 'check' : 'copy'} size={13} />
      <span>{copied ? c.analysisCopied : c.analysisCopy}</span>
    </button>
  );
}

function AnalysisBlock({ store, item, analysis, c, lang }) {
  const a = analysis || {};
  const status = a.status || 'idle';
  const running = status === 'running';
  const hasText = typeof a.text === 'string' && a.text.trim().length > 0;
  const modelLabel = [a.provider, a.model].filter(Boolean).join(' / ');
  const run = (question) => {
    void store.startAnalysis(typeof question === 'string' ? question : '');
  };
  return (
    <section className={`tt-analysis is-${status}`} aria-label={c.analysisAria}>
      <div className="tt-analysis-head">
        <span className="tt-analysis-icon"><Icon name="sparkles" size={15} /></span>
        <span className="tt-analysis-title">{c.analysisTitle}</span>
        {modelLabel ? <span className="tt-analysis-model" title={modelLabel}>{modelLabel}</span> : null}
      </div>

      {status === 'idle' ? (
        <div className="tt-analysis-idle">
          <div className="tt-analysis-idle-title">{c.analysisIdleTitle}</div>
          <p className="tt-analysis-idle-body">{c.analysisIdleBody}</p>
          <button type="button" className="tt-primary-btn" onClick={() => run('')}>
            <Icon name="sparkles" size={14} />
            <span>{c.analysisRun}</span>
          </button>
        </div>
      ) : null}

      {running ? (
        <>
          <div className="tt-analysis-status-row">
            <span className="tt-spinner" />
            <span>{c.analysisRunning}</span>
            {a.question ? <span className="tt-analysis-question-inline">{a.question}</span> : null}
          </div>
          {hasText ? <div className="tt-analysis-answer">{a.text}</div> : (
            <div className="tt-analysis-waiting" aria-hidden="true">
              <span /><span /><span />
            </div>
          )}
          <div className="tt-analysis-actions">
            <button type="button" className="tt-ghost-btn" onClick={() => store.stopAnalysis()}>
              <Icon name="stop" size={13} />
              <span>{c.analysisStop}</span>
            </button>
          </div>
        </>
      ) : null}

      {status === 'done' || status === 'stopped' ? (
        <>
          {a.question ? (
            <div className="tt-analysis-question">
              <span>{c.analysisQuestion}</span>
              <span>{a.question}</span>
            </div>
          ) : null}
          {hasText ? <div className="tt-analysis-answer">{a.text}</div> : null}
          {status === 'stopped' ? <div className="tt-analysis-note">{c.analysisStopped}</div> : null}
          {a.truncated ? <div className="tt-analysis-note">{c.analysisTruncated}</div> : null}
          <div className="tt-analysis-actions">
            {hasText ? <CopyButton text={a.text} c={c} /> : null}
            <button type="button" className="tt-ghost-btn" onClick={() => run(a.ask || '')}>
              <Icon name="refresh" size={13} />
              <span>{c.analysisRetry}</span>
            </button>
          </div>
        </>
      ) : null}

      {status === 'error' ? (
        <>
          {a.question ? (
            <div className="tt-analysis-question">
              <span>{c.analysisQuestion}</span>
              <span>{a.question}</span>
            </div>
          ) : null}
          {hasText ? <div className="tt-analysis-answer">{a.text}</div> : null}
          <div className="tt-analysis-error" role="alert">{a.error || c.analysisEmptyError}</div>
          <div className="tt-analysis-actions">
            <button type="button" className="tt-ghost-btn" onClick={() => run(a.ask || '')}>
              <Icon name="refresh" size={13} />
              <span>{c.analysisRetry}</span>
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}

function ImageLightbox({ src, alt, c, onClose }) {
  React.useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);
  return (
    <div
      className="tt-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={c.imagePreviewAria}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="tt-lightbox-close"
        aria-label={c.imageCloseAria}
        title={c.imageCloseAria}
        onClick={onClose}
      >
        <Icon name="close" size={18} />
      </button>
      <img className="tt-lightbox-img" src={src} alt={alt || ''} referrerPolicy="no-referrer" />
    </div>
  );
}

function DetailCover({ item, article, c, show }) {
  const { useEffect, useState } = React;
  const proxy = `${COVER_BASE}${encodeURIComponent(item.id)}`;
  const [src, setSrc] = useState(article?.cover || proxy);
  const [failed, setFailed] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  useEffect(() => {
    setSrc(article?.cover || proxy);
    setFailed(false);
    setPreviewOpen(false);
  }, [item.id, article?.cover, proxy]);
  if (!show || failed) return null;
  return (
    <>
      <div className="tt-detail-cover">
        <img
          src={src}
          alt={c.detailCoverAlt}
          title={c.imageZoomHint}
          loading="lazy"
          referrerPolicy="no-referrer"
          onDoubleClick={() => setPreviewOpen(true)}
          onError={() => {
            if (article?.cover && src !== proxy) setSrc(proxy);
            else setFailed(true);
          }}
        />
      </div>
      {previewOpen ? (
        <ImageLightbox src={src} alt={c.detailCoverAlt} c={c} onClose={() => setPreviewOpen(false)} />
      ) : null}
    </>
  );
}

function ArticleImage({ url, c }) {
  const [failed, setFailed] = React.useState(false);
  const [previewOpen, setPreviewOpen] = React.useState(false);
  React.useEffect(() => {
    setPreviewOpen(false);
  }, [url]);
  if (failed) return null;
  return (
    <>
      <figure className="tt-article-figure">
        <img
          src={url}
          alt=""
          title={c.imageZoomHint}
          loading="lazy"
          referrerPolicy="no-referrer"
          onDoubleClick={() => setPreviewOpen(true)}
          onError={() => setFailed(true)}
        />
      </figure>
      {previewOpen ? (
        <ImageLightbox src={url} alt="" c={c} onClose={() => setPreviewOpen(false)} />
      ) : null}
    </>
  );
}

function ArticleImageBlock({ url, display, c }) {
  const [open, setOpen] = React.useState(false);
  if (display === 'hidden') return null;
  if (display === 'collapsed') {
    return (
      <div className="tt-image-block">
        <button
          type="button"
          className="tt-image-toggle tt-image-inline"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name="image" size={12} />
          <span>{open ? c.articleImageCollapse : c.articleImageExpand}</span>
          <Icon name={open ? 'chevronUp' : 'chevronDown'} size={12} />
        </button>
        {open ? <ArticleImage url={url} c={c} /> : null}
      </div>
    );
  }
  return <ArticleImage url={url} c={c} />;
}

function VideoPlayer({ item, article, c }) {
  const [failed, setFailed] = React.useState(false);
  const src = `${VIDEO_BASE}${encodeURIComponent(item.id)}`;
  const poster = article?.video?.poster || article?.cover || item.cover || '';
  React.useEffect(() => {
    setFailed(false);
  }, [item.id]);
  if (failed) {
    return (
      <div className="tt-video-error" role="alert">
        <span>{c.videoError}</span>
        <a className="tt-link-btn" href={item.url} target="_blank" rel="noopener noreferrer">
          <Icon name="external" size={13} />
          <span>{c.detailReadOriginal}</span>
        </a>
      </div>
    );
  }
  return (
    <div className="tt-video-wrap">
      <video
        className="tt-video"
        controls
        playsInline
        preload="metadata"
        poster={poster || undefined}
        aria-label={c.videoAria}
        onError={() => setFailed(true)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="tt-video-note">{c.videoPlaybackNote}</div>
    </div>
  );
}

function ArticleSection({ store, item, articleState, prefs, c }) {
  const status = articleState?.status || 'loading';
  const article = articleState?.data;
  const title = item.kind === 'video' ? c.articleVideoTitle : c.articleTitle;
  const blocks = article?.blocks || [];
  const imageCount = blocks.filter((block) => block.type === 'image').length;
  const imageDisplay = prefs.articleImageDisplay;
  const imageSize = prefs.articleImageSize;
  return (
    <section className="tt-article" aria-label={title}>
      <div className="tt-article-head">
        <span className="tt-article-icon"><Icon name="news" size={15} /></span>
        <span className="tt-article-title">{title}</span>
        {status === 'ready' && article?.textLength > 0 ? (
          <span className="tt-article-meta">{c.articleSourceNote}</span>
        ) : null}
      </div>
      {status === 'loading' ? (
        <div className="tt-article-loading" aria-busy="true">
          <div className="tt-article-loading-label">
            <span className="tt-spinner" />
            <span>{c.articleLoading}</span>
          </div>
          <span />
          <span />
          <span />
        </div>
      ) : null}
      {status === 'error' ? (
        <div className="tt-article-error" role="alert">
          <div className="tt-article-error-title">{c.articleErrorTitle}</div>
          <div className="tt-article-error-msg">{articleState?.error || c.articleUnavailable}</div>
          <button type="button" className="tt-ghost-btn" onClick={() => void store.loadArticle(item.id)}>
            <Icon name="refresh" size={13} />
            <span>{c.articleRetry}</span>
          </button>
        </div>
      ) : null}
      {status === 'ready' ? (
        <>
          {article?.video?.available ? <VideoPlayer item={item} article={article} c={c} /> : null}
          {article?.contentUnavailable ? (
            <div className="tt-analysis-note">
              {item.kind === 'video' ? c.articleVideoUnavailable : c.articleUnavailable}
            </div>
          ) : (
            <>
              {blocks.length > 0 ? (
                <div className={`tt-article-body is-${imageSize}`}>
                  {imageDisplay === 'hidden' && imageCount > 0 ? (
                    <div className="tt-article-images-note">{c.articleImagesHidden}</div>
                  ) : null}
                  {blocks.map((block, index) => (
                    block.type === 'image'
                      ? (
                        <ArticleImageBlock
                          key={`img-${item.id}-${index}-${imageDisplay}`}
                          url={block.url}
                          display={imageDisplay}
                          c={c}
                        />
                      )
                      : <p key={`p-${index}`}>{block.text}</p>
                  ))}
                </div>
              ) : null}
              {blocks.length > 0 ? <div className="tt-article-end">{c.articleEnd}</div> : null}
            </>
          )}
        </>
      ) : null}
    </section>
  );
}

function DetailCard({ store, item, analysis, articleState, prefs, c, lang, now, stale }) {
  const kindLabel = item.kind === 'video' ? c.detailKindVideo : c.detailKindArticle;
  const channelLabel = item.channelId === 'hot' ? c.channelHot : c.channelRecommend;
  const timeText = item.rankedAt ? formatRelativeTime(item.rankedAt, now, lang) : '';
  const timeTitle = item.rankedAt ? formatDateTime(item.rankedAt, lang) : '';
  return (
    <article className={`tt-detail is-title-${prefs.titleSize}`} key={item.id} aria-label={c.detailAria}>
      <div className="tt-detail-head">
        <div className="tt-detail-top">
          <span className="tt-detail-badge"><span className="tt-live-dot" />{c.detailEyebrow}</span>
          <span className="tt-pill">{kindLabel}</span>
          <span className="tt-detail-channel">{channelLabel}</span>
          {stale ? <span className="tt-stale">{c.detailStale}</span> : null}
        </div>
        <h2 className="tt-detail-title">{item.title}</h2>
        <div className="tt-detail-meta">
          <span className="tt-meta-item"><Icon name="user" size={12} />{item.source}</span>
          {timeText ? (
            <span className="tt-meta-item" title={timeTitle}>
              <Icon name="clock" size={12} />{timeText}
            </span>
          ) : null}
          {item.commentsCount > 0 ? (
            <span className="tt-meta-item">
              <Icon name="message" size={12} />{formatCount(item.commentsCount, lang)}
            </span>
          ) : null}
          {item.kind === 'video' && item.videoDuration ? (
            <span className="tt-meta-item"><Icon name="play" size={11} />{item.videoDuration}</span>
          ) : null}
        </div>
      </div>
      <div className={`tt-detail-body is-body-${prefs.bodySize}`}>
        <DetailCover
          item={item}
          article={articleState?.data}
          c={c}
          show={prefs.showDetailCover && prefs.articleImageDisplay !== 'hidden' && !articleState?.data?.video?.available}
        />
        {prefs.showAbstract ? (
          <p className={`tt-detail-abstract${item.abstract ? '' : ' is-empty'}`}>
            {item.abstract || c.detailNoAbstract}
          </p>
        ) : null}
        {item.tag ? (
          <div className="tt-detail-tags">
            <span className="tt-tag">#{item.tag}</span>
          </div>
        ) : null}
        <div className="tt-detail-actions">
          <button
            type="button"
            className="tt-link-btn"
            title={c.commentsOpenAria}
            onClick={() => store.openComments(item.id)}
          >
            <Icon name="message" size={13} />
            <span>
              {item.commentsCount > 0
                ? formatTemplate(c.detailComments, { count: item.commentsCount })
                : c.commentsTitle}
            </span>
          </button>
          <a
            className="tt-link-btn"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={c.detailOriginalHint}
          >
            <Icon name="external" size={13} />
            <span>{c.detailReadOriginal}</span>
          </a>
        </div>
        <ArticleSection store={store} item={item} articleState={articleState} prefs={prefs} c={c} />
        <AnalysisBlock store={store} item={item} analysis={analysis} c={c} lang={lang} />
      </div>
    </article>
  );
}

function Composer({ store, state, c }) {
  const { useState } = React;
  const [value, setValue] = useState('');
  const item = state.selectedItem;
  const analysis = item ? state.analyses[item.id] : null;
  const running = analysis?.status === 'running';
  const disabled = !item || running;
  const hasAgentContent = Boolean(item)
    || Object.keys(state.analyses).length > 0
    || Object.keys(state.articles).length > 0;
  const submit = (event) => {
    event.preventDefault();
    const text = value.trim();
    if (disabled || !text) return;
    setValue('');
    void store.startAnalysis(text);
  };
  const placeholder = !item
    ? c.composerDisabled
    : running
      ? `${c.analysisRunning}…`
      : c.composerPlaceholder;
  return (
    <div className="tt-composer-dock">
      {item ? (
        <div className="tt-quick-row" aria-label={c.quickAria}>
          {QUICK_QUESTIONS.map((key) => (
            <button
              key={key}
              type="button"
              className="tt-quick-chip"
              disabled={disabled}
              onClick={() => void store.startAnalysis(c[QUICK_ASK[key]])}
            >
              <Icon name="sparkles" size={12} />
              <span>{c[key]}</span>
            </button>
          ))}
        </div>
      ) : null}
      <form className="tt-composer" onSubmit={submit}>
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          aria-label={c.composerAria}
          disabled={disabled}
          autoComplete="off"
          spellCheck="false"
        />
        <button
          type="submit"
          className="tt-send-btn"
          aria-label={c.send}
          title={c.send}
          disabled={disabled || !value.trim()}
        >
          <Icon name="arrowUp" size={17} />
        </button>
        <button
          type="button"
          className="tt-clear-btn"
          aria-label={c.clearAgentAria}
          title={c.clearAgentAria}
          disabled={!hasAgentContent}
          onClick={() => store.clearAgent()}
        >
          <Icon name="trash" size={15} />
        </button>
      </form>
      <div className="tt-composer-hint">{c.composerHint}</div>
    </div>
  );
}

function AgentPane({ store, state, c, now }) {
  const item = state.selectedItem;
  const analysis = item ? state.analyses[item.id] : null;
  const articleState = item ? state.articles[item.id] : null;
  return (
    <>
      <div className="tt-agent-scroll">
        <div className="tt-thread">
          <div className="tt-request">
            <div className="tt-request-label">{c.brand}</div>
            <div className="tt-user-msg">{c.userGoal}</div>
          </div>
          <GoalCard c={c} />
          <ProcessRows state={state} c={c} now={now} />
          {item ? (
            <DetailCard
              store={store}
              item={item}
              analysis={analysis}
              articleState={articleState}
              prefs={state.prefs}
              c={c}
              lang={state.lang}
              now={now}
              stale={state.selectedStale}
            />
          ) : (
            <AgentEmpty c={c} />
          )}
        </div>
      </div>
      <Composer store={store} state={state} c={c} />
    </>
  );
}

function NewsSkeleton({ c }) {
  return (
    <div className="tt-news-list" aria-label={c.newsSkeleton} aria-busy="true">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="tt-news-card tt-skeleton-card" aria-hidden="true">
          <span className="tt-skeleton tt-skeleton-rank" />
          <span className="tt-skeleton-main">
            <span className="tt-skeleton tt-skeleton-title" />
            <span className="tt-skeleton tt-skeleton-title is-short" />
            <span className="tt-skeleton tt-skeleton-meta" />
          </span>
          <span className="tt-skeleton tt-skeleton-thumb" />
        </div>
      ))}
    </div>
  );
}

function NewsThumb({ item, c }) {
  const { useEffect, useState } = React;
  const proxy = `${COVER_BASE}${encodeURIComponent(item.id)}`;
  const [src, setSrc] = useState(proxy);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setSrc(proxy);
    setFailed(false);
  }, [proxy, item.avatar]);
  if (failed) {
    return (
      <span className="tt-news-thumb tt-thumb-fallback" aria-hidden="true">
        <span>{Array.from(item.source || c.brand)[0]}</span>
      </span>
    );
  }
  return (
    <span className="tt-news-thumb">
      <img
        src={src}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => {
          if (item.avatar && src !== item.avatar) setSrc(item.avatar);
          else setFailed(true);
        }}
      />
      {item.kind === 'video' ? (
        <span className="tt-thumb-play"><Icon name="play" size={10} /></span>
      ) : null}
    </span>
  );
}

function NewsCard({ store, item, selected, imageSize, c, now, lang }) {
  const timeText = item.rankedAt ? formatRelativeTime(item.rankedAt, now, lang) : '';
  const hideThumb = imageSize === 'hidden';
  return (
    <button
      type="button"
      className={`tt-news-card thumb-${imageSize}${selected ? ' is-selected' : ''}${hideThumb ? ' has-no-thumb' : ''}`}
      aria-pressed={selected}
      aria-label={formatTemplate(c.selectNewsAria, { title: item.title })}
      onClick={() => store.selectItem(item.id)}
    >
      <span className="tt-rank">{String(item.rank || 0).padStart(2, '0')}</span>
      <span className="tt-news-main">
        <span className="tt-news-card-title">{item.title}</span>
        <span className="tt-news-card-meta">
          <span className="tt-news-card-source">{item.source}</span>
          {timeText ? <><span className="tt-news-card-dot">·</span><span>{timeText}</span></> : null}
          {item.kind === 'video' ? (
            <><span className="tt-news-card-dot">·</span><span>{c.detailKindVideo}{item.videoDuration ? ` ${item.videoDuration}` : ''}</span></>
          ) : null}
          {item.commentsCount > 0 ? (
            <><span className="tt-news-card-dot">·</span><span>{formatCount(item.commentsCount, lang)} {c.detailMetaComments}</span></>
          ) : null}
          {item.channelId === 'hot' ? (
            <><span className="tt-news-card-dot">·</span><span className="tt-news-card-channel">{c.channelHot}</span></>
          ) : null}
        </span>
      </span>
      {hideThumb ? null : <NewsThumb item={item} c={c} />}
    </button>
  );
}

function NewsBanner({ store, state, c }) {
  const { account, feed } = state;
  if (feed.guestFallback && feed.warning) {
    return (
      <div className="tt-news-banner is-warning">
        <span className="tt-news-banner-icon"><Icon name="alert" size={15} /></span>
        <div className="tt-news-banner-main">
          <div className="tt-news-banner-title">{c.newsGuestFallback}</div>
          <div className="tt-news-banner-body">{feed.warning}</div>
        </div>
        <button type="button" className="tt-news-banner-btn" onClick={() => store.setAccountModalOpen(true)}>
          {c.newsBannerManage}
        </button>
      </div>
    );
  }
  if (feed.error && feed.items.length > 0) {
    return (
      <div className="tt-news-banner is-error">
        <span className="tt-news-banner-icon"><Icon name="alert" size={15} /></span>
        <div className="tt-news-banner-main">
          <div className="tt-news-banner-title">{c.newsErrorTitle}</div>
          <div className="tt-news-banner-body">{feed.error}</div>
        </div>
        <button type="button" className="tt-news-banner-btn" onClick={() => void store.refreshFeed({ notify: true })}>
          {c.newsRetry}
        </button>
      </div>
    );
  }
  if (account.status !== 'loading' && !account.loggedIn) {
    return (
      <div className="tt-news-banner">
        <span className="tt-news-banner-icon"><Icon name="key" size={15} /></span>
        <div className="tt-news-banner-main">
          <div className="tt-news-banner-title">{c.newsBannerGuestTitle}</div>
          <div className="tt-news-banner-body">{c.newsBannerGuestBody}</div>
        </div>
        <button type="button" className="tt-news-banner-btn" onClick={() => store.setAccountModalOpen(true)}>
          {c.newsBannerLogin}
        </button>
      </div>
    );
  }
  return null;
}

function NewsPane({ store, state, c, now }) {
  const { feed, account } = state;
  const scrollRef = React.useRef(null);
  const allItems = feed.items;
  const items = filterFeedItems(allItems, state.prefs.contentTypes);
  const refreshing = feed.status === 'loading' || feed.status === 'refreshing';
  const hasFilter = state.prefs.contentTypes.length < CONTENT_TYPES.length;
  const updatedText = feed.fetchedAt
    ? formatTemplate(c.newsUpdated, { time: formatClock(feed.fetchedAt, state.lang) })
    : c.loadingFeed;
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 220) void store.loadMoreFeed();
  };
  React.useEffect(() => {
    if (!feed.hasMore || feed.loadingMore || refreshing || feed.loadMoreError) return;
    if (state.prefs.contentTypes.length === 0) return;
    if (items.length >= 6) return;
    void store.loadMoreFeed();
  }, [
    feed.hasMore,
    feed.loadingMore,
    feed.loadMoreError,
    refreshing,
    items.length,
    state.prefs.contentTypes.length,
    store,
  ]);
  return (
    <>
      <div className="tt-news-head">
        <div className="tt-news-eyebrow-row">
          <span className="tt-eyebrow">{c.newsEyebrow}</span>
          <span className="tt-news-source">{c.newsSource}</span>
        </div>
        <div className="tt-news-title-row">
          <span className="tt-news-live-dot" />
          <h2 className="tt-news-title">{c.newsTitle}</h2>
          <span className="tt-news-count" aria-label={formatTemplate(c.newsCountAria, { count: items.length })}>
            {formatTemplate(c.newsCount, { count: items.length })}
          </span>
          <button
            type="button"
            className="tt-icon-btn tt-news-refresh"
            aria-label={c.newsRefresh}
            title={c.newsRefresh}
            disabled={refreshing}
            onClick={() => void store.refreshFeed({ notify: true })}
          >
            <Icon name="refresh" size={15} className={refreshing ? 'tt-spin' : ''} />
          </button>
        </div>
        <div className="tt-news-sub">
          <span>{updatedText}</span>
          {feed.supplemented ? <><span className="tt-sub-dot">·</span><span>{c.newsSupplemented}</span></> : null}
          {hasFilter ? <><span className="tt-sub-dot">·</span><span className="tt-news-filter">{c.newsFiltered}</span></> : null}
          <span className="tt-sub-dot">·</span>
          <span className={feed.loggedIn ? 'is-cookie' : ''}>
            {feed.loggedIn ? c.newsUsingCookies : c.newsGuest}
          </span>
        </div>
      </div>

      <NewsBanner store={store} state={state} c={c} />

      <div className="tt-news-scroll" ref={scrollRef} onScroll={onScroll}>
        {refreshing && allItems.length === 0 ? <NewsSkeleton c={c} /> : null}
        {!refreshing && feed.status === 'error' && allItems.length === 0 ? (
          <div className="tt-news-empty" role="alert">
            <div className="tt-news-empty-icon"><Icon name="alert" size={24} /></div>
            <div className="tt-news-empty-title">{c.newsErrorTitle}</div>
            <p className="tt-news-empty-body">{feed.error || c.feedErrorNetwork}</p>
            <button type="button" className="tt-primary-btn" onClick={() => void store.refreshFeed({ notify: true })}>
              <Icon name="refresh" size={14} />
              <span>{c.newsRetry}</span>
            </button>
          </div>
        ) : null}
        {!refreshing && feed.status !== 'error' && allItems.length === 0 ? (
          <div className="tt-news-empty">
            <div className="tt-news-empty-icon"><Icon name="news" size={24} /></div>
            <div className="tt-news-empty-title">{c.newsEmptyTitle}</div>
            <p className="tt-news-empty-body">{c.newsEmptyBody}</p>
            <button type="button" className="tt-primary-btn" onClick={() => void store.refreshFeed({ notify: true })}>
              <Icon name="refresh" size={14} />
              <span>{c.newsEmptyRetry}</span>
            </button>
          </div>
        ) : null}
        {!refreshing && allItems.length > 0 && items.length === 0 && !feed.loadingMore && !feed.loadMoreError ? (
          <div className="tt-news-empty">
            <div className="tt-news-empty-icon"><Icon name="news" size={24} /></div>
            <div className="tt-news-empty-title">{c.newsFilterEmptyTitle}</div>
            <p className="tt-news-empty-body">{c.newsFilterEmptyBody}</p>
            <button type="button" className="tt-primary-btn" onClick={() => store.setSettingsOpen(true)}>
              <Icon name="gear" size={14} />
              <span>{c.newsFilterEmptyAction}</span>
            </button>
          </div>
        ) : null}
        {items.length > 0 ? (
          <>
            <div className="tt-news-list" role="feed" aria-label={c.rightPaneLabel} aria-busy={refreshing || feed.loadingMore}>
              {items.map((item) => (
                <NewsCard
                  key={item.id}
                  store={store}
                  item={item}
                  selected={state.selectedId === item.id}
                  imageSize={state.prefs.listImageSize}
                  c={c}
                  now={now}
                  lang={state.lang}
                />
              ))}
            </div>
            {feed.loadingMore ? (
              <div className="tt-news-footer" role="status">
                <span className="tt-spinner" />
                <span>{c.newsLoadingMore}</span>
              </div>
            ) : null}
            {feed.loadMoreError ? (
              <div className="tt-news-footer is-error" role="alert">
                <span>{c.newsLoadMoreError}</span>
                <button type="button" className="tt-news-footer-btn" onClick={() => void store.loadMoreFeed()}>
                  {c.newsLoadMoreRetry}
                </button>
              </div>
            ) : null}
            {!feed.hasMore && !feed.loadingMore && !feed.loadMoreError ? (
              <div className="tt-news-footer">{c.newsNoMore}</div>
            ) : null}
          </>
        ) : null}
        {items.length === 0 && feed.loadingMore ? (
          <div className="tt-news-footer" role="status">
            <span className="tt-spinner" />
            <span>{c.newsLoadingMore}</span>
          </div>
        ) : null}
        {items.length === 0 && feed.loadMoreError ? (
          <div className="tt-news-footer is-error" role="alert">
            <span>{c.newsLoadMoreError}</span>
            <button type="button" className="tt-news-footer-btn" onClick={() => void store.loadMoreFeed()}>
              {c.newsLoadMoreRetry}
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}

function browserStateCopy(browser, c) {
  switch (browser.state) {
    case 'opening':
      return { title: c.accountOpening, body: c.accountModalSub, tone: 'busy' };
    case 'waiting':
      return { title: c.accountWaiting, body: c.accountModalSub, tone: 'busy' };
    case 'confirming':
      return { title: c.accountConfirming, body: c.accountModalSub, tone: 'busy' };
    case 'confirmed':
      return { title: c.accountConfirmed, body: c.accountModalSub, tone: 'success' };
    case 'closed':
      return { title: c.accountClosed, body: c.accountModalSub, tone: 'idle' };
    case 'error':
      return { title: browser.error || c.accountError, body: c.accountModalSub, tone: 'error' };
    default:
      return null;
  }
}

function AccountAvatar({ user, size = 16, className = '' }) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    setFailed(false);
  }, [user?.avatar]);
  const hasAvatar = Boolean(user?.avatar) && !failed;
  return (
    <span className={`tt-account-avatar${className ? ` ${className}` : ''}`}>
      {hasAvatar ? (
        <img
          src={user.avatar}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : <Icon name="user" size={size} />}
    </span>
  );
}

function AccountModal({ store, state, c }) {
  const { account } = state;
  const browser = account.browser || { state: 'idle', error: '', openedAt: 0, user: null };
  const running = ['opening', 'waiting', 'confirming'].includes(browser.state);
  const browserCopy = browserStateCopy(browser, c);
  const closeRef = React.useRef(null);

  React.useEffect(() => {
    if (!state.accountModalOpen) return undefined;
    const previous = document.activeElement;
    const timer = setTimeout(() => {
      try {
        closeRef.current?.focus();
      } catch {
        /* focus is optional */
      }
    }, 0);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        store.setAccountModalOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      try {
        if (previous && typeof previous.focus === 'function') previous.focus();
      } catch {
        /* ignore */
      }
    };
  }, [state.accountModalOpen, store]);

  if (!state.accountModalOpen) return null;

  const showLoggedIn = account.loggedIn && !running
    && (browser.state === 'idle' || browser.state === 'confirmed');
  const showGuest = !account.loggedIn && !running && browser.state === 'idle';
  const showConfirmed = browser.state === 'confirmed' && !account.loggedIn;
  const showError = browser.state === 'error';
  const showClosed = browser.state === 'closed';
  const bodyClass = `tt-login-state${browserCopy ? ` is-${browserCopy.tone}` : ''}`;
  const modalTitle = showLoggedIn ? c.accountModalProfileTitle : c.accountModalTitle;
  const modalSub = showLoggedIn ? c.accountModalProfileSub : c.accountModalSub;

  return (
    <div
      className="tt-modal-layer"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) store.setAccountModalOpen(false);
      }}
    >
      <div
        className="tt-modal"
        role="dialog"
        aria-modal="true"
        aria-label={c.accountDialogAria}
        aria-labelledby="tt-account-modal-title"
      >
        <div className="tt-modal-head">
          <div>
            <h2 className="tt-modal-title" id="tt-account-modal-title">{modalTitle}</h2>
            <p className="tt-modal-sub">{modalSub}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="tt-icon-btn tt-modal-close"
            aria-label={c.accountCloseAria}
            title={c.accountCloseAria}
            onClick={() => store.setAccountModalOpen(false)}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="tt-modal-body">
          {running && browserCopy ? (
            <div className={bodyClass}>
              <div className="tt-login-icon"><span className="tt-spinner" /></div>
              <div>
                <div className="tt-login-state-title">{browserCopy.title}</div>
                <div className="tt-login-state-sub">{browserCopy.body}</div>
              </div>
            </div>
          ) : null}
          {showConfirmed ? (
            <div className={bodyClass}>
              <div className="tt-login-icon"><Icon name="check" size={18} /></div>
              <div>
                <div className="tt-login-state-title">{c.accountConfirmed}</div>
                <div className="tt-login-state-sub">
                  {formatTemplate(c.accountLoggedSub, {
                    count: account.cookieCount,
                    session: account.sessionCookieCount,
                  })}
                </div>
              </div>
            </div>
          ) : null}
          {showLoggedIn ? (
            <>
              <div className="tt-account-profile">
                <AccountAvatar user={account.user} size={24} className="tt-account-profile-avatar" />
                <div className="tt-account-profile-main">
                  <div className="tt-account-profile-name">
                    {account.user?.nickname || c.accountLoggedTitle}
                  </div>
                  <div className="tt-account-profile-meta">
                    {account.user?.uid ? (
                      <span>{c.accountUserId} {account.user.uid}</span>
                    ) : null}
                    {account.user?.followingCount > 0 ? (
                      <>
                        {account.user?.uid ? <span className="tt-sub-dot">·</span> : null}
                        <span>
                          {formatTemplate(c.accountFollowing, { n: account.user.followingCount })}
                        </span>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
              <div className="tt-account-profile-note">
                {formatTemplate(c.accountLoggedSub, {
                  count: account.cookieCount,
                  session: account.sessionCookieCount,
                })}
              </div>
              {account.profileError ? (
                <div className="tt-modal-note">{account.profileError}</div>
              ) : null}
            </>
          ) : null}
          {showGuest ? (
            <div className={bodyClass}>
              <div className="tt-login-icon"><Icon name="key" size={18} /></div>
              <div>
                <div className="tt-login-state-title">{c.accountGuestTitle}</div>
                <div className="tt-login-state-sub">{c.accountGuestSub}</div>
              </div>
            </div>
          ) : null}
          {showError && browserCopy ? (
            <div className={bodyClass} role="alert">
              <div className="tt-login-icon"><Icon name="alert" size={18} /></div>
              <div>
                <div className="tt-login-state-title">{c.accountError}</div>
                <div className="tt-login-state-sub">{browserCopy.title}</div>
              </div>
            </div>
          ) : null}
          {showClosed && browserCopy ? (
            <div className={bodyClass}>
              <div className="tt-login-icon"><Icon name="globe" size={18} /></div>
              <div>
                <div className="tt-login-state-title">{browserCopy.title}</div>
                <div className="tt-login-state-sub">{browserCopy.body}</div>
              </div>
            </div>
          ) : null}

          {showGuest || showClosed || showError ? (
            <div className="tt-modal-actions">
              <button
                type="button"
                className="tt-primary-btn"
                onClick={() => void store.startBrowserLogin()}
              >
                <Icon name="globe" size={14} />
                <span>
                  {showError
                    ? c.accountRetry
                    : showClosed && account.loggedIn
                      ? c.accountRelogin
                      : c.accountOpenBrowser}
                </span>
              </button>
              {showClosed ? (
                <button type="button" className="tt-ghost-btn" onClick={() => store.setAccountModalOpen(false)}>
                  {c.accountDone}
                </button>
              ) : null}
            </div>
          ) : null}
          {running ? (
            <div className="tt-modal-actions">
              <button type="button" className="tt-ghost-btn" onClick={() => void store.cancelBrowserLogin()}>
                <Icon name="close" size={13} />
                <span>{c.accountCancel}</span>
              </button>
            </div>
          ) : null}
          {showConfirmed ? (
            <div className="tt-modal-actions">
              <button type="button" className="tt-primary-btn" onClick={() => store.setAccountModalOpen(false)}>
                <Icon name="check" size={14} />
                <span>{c.accountDone}</span>
              </button>
            </div>
          ) : null}
          {showLoggedIn ? (
            <>
              <div className="tt-modal-actions">
                <button
                  type="button"
                  className="tt-primary-btn"
                  onClick={() => void store.startBrowserLogin()}
                >
                  <Icon name="refresh" size={14} />
                  <span>{c.accountRelogin}</span>
                </button>
                <button
                  type="button"
                  className="tt-ghost-btn is-danger"
                  onClick={() => void store.logout()}
                >
                  <Icon name="logout" size={13} />
                  <span>{c.accountLogout}</span>
                </button>
              </div>
              <div className="tt-modal-note">{c.accountReloginHint}</div>
              <div className="tt-modal-note">{c.accountClearNote}</div>
            </>
          ) : null}
          <div className="tt-modal-note">
            <div>{c.accountPrivacy}</div>
            <div className="tt-modal-note-sub">{c.accountBrowserPathNote}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommentAvatar({ comment, small = false }) {
  return (
    <AccountAvatar
      user={{ avatar: comment?.avatar || '' }}
      size={small ? 12 : 14}
      className={`tt-comment-avatar${small ? ' is-small' : ''}`}
    />
  );
}

function ReplyEditor({ target, value, busy, error, c, onChange, onSubmit, onCancel }) {
  return (
    <form
      className="tt-reply-editor"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="tt-reply-target">
        {formatTemplate(c.commentsReplyTo, { name: target.author || c.commentsAnonymous })}
      </div>
      <textarea
        className="tt-reply-textarea"
        value={value}
        rows={3}
        maxLength={1000}
        disabled={busy}
        placeholder={c.commentsReplyPlaceholder}
        aria-label={c.commentsReplyPlaceholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <div className="tt-reply-error" role="alert">{error}</div> : null}
      <div className="tt-reply-actions">
        <button type="submit" className="tt-primary-btn" disabled={busy || !value.trim()}>
          {busy ? <span className="tt-spinner" /> : <Icon name="arrowUp" size={13} />}
          <span>{c.commentsReplySubmit}</span>
        </button>
        <button type="button" className="tt-ghost-btn" disabled={busy} onClick={onCancel}>
          {c.commentsReplyCancel}
        </button>
      </div>
    </form>
  );
}

function CommentItem({
  store,
  comment,
  replies,
  expanded,
  replyTarget,
  replyText,
  replyBusy,
  replyError,
  c,
  lang,
  onReply,
  onReplyText,
  onSubmitReply,
  onCancelReply,
  onToggleReplies,
}) {
  const timeText = comment.createdAt ? formatRelativeTime(comment.createdAt, Date.now(), lang) : '';
  const repliesState = replies || {
    status: 'idle',
    items: [],
    hasMore: false,
    nextOffset: 0,
    error: '',
    loadingMore: false,
    loadMoreError: '',
  };
  const isTopReply = replyTarget && replyTarget.commentId === comment.id && !replyTarget.replyId;
  const showReplies = expanded && comment.replyCount > 0;
  return (
    <article className="tt-comment">
      <CommentAvatar comment={comment} />
      <div className="tt-comment-main">
        <div className="tt-comment-head">
          <span className="tt-comment-author">{comment.author || c.commentsAnonymous}</span>
          {timeText ? <span className="tt-comment-time">{timeText}</span> : null}
          {comment.ipLocation ? <span className="tt-comment-location">{comment.ipLocation}</span> : null}
        </div>
        <div className="tt-comment-content">{comment.content}</div>
        <div className="tt-comment-actions">
          {comment.diggCount > 0 ? (
            <span className="tt-comment-likes">
              {formatTemplate(c.commentsLikes, { count: comment.diggCount })}
            </span>
          ) : null}
          <button
            type="button"
            className="tt-comment-action"
            onClick={() => onReply({ commentId: comment.id, author: comment.author })}
          >
            {c.commentsReply}
          </button>
          {comment.replyCount > 0 ? (
            <button type="button" className="tt-comment-action" onClick={() => onToggleReplies(comment.id)}>
              {expanded
                ? c.commentsHideReplies
                : formatTemplate(c.commentsViewReplies, { count: comment.replyCount })}
            </button>
          ) : null}
        </div>
        {isTopReply ? (
          <ReplyEditor
            target={replyTarget}
            value={replyText}
            busy={replyBusy}
            error={replyError}
            c={c}
            onChange={onReplyText}
            onSubmit={onSubmitReply}
            onCancel={onCancelReply}
          />
        ) : null}
        {showReplies ? (
          <div className="tt-replies">
            {repliesState.status === 'loading' ? (
              <div className="tt-replies-state">
                <span className="tt-spinner" />
                <span>{c.commentsRepliesLoading}</span>
              </div>
            ) : null}
            {repliesState.status === 'error' ? (
              <div className="tt-replies-state is-error" role="alert">
                <span>{repliesState.error || c.commentsRepliesError}</span>
                <button
                  type="button"
                  className="tt-comment-action"
                  onClick={() => void store.loadCommentReplies(comment.id, 0, false)}
                >
                  {c.commentsRetry}
                </button>
              </div>
            ) : null}
            {repliesState.status === 'ready' && repliesState.items.length === 0 ? (
              <div className="tt-replies-state">{c.commentsRepliesEmpty}</div>
            ) : null}
            {repliesState.items.map((reply) => {
              const replyTime = reply.createdAt ? formatRelativeTime(reply.createdAt, Date.now(), lang) : '';
              const isReplyReply = replyTarget
                && replyTarget.commentId === comment.id
                && replyTarget.replyId === reply.id;
              return (
                <div className="tt-reply" key={reply.id}>
                  <CommentAvatar comment={reply} small />
                  <div className="tt-reply-main">
                    <div className="tt-comment-head">
                      <span className="tt-comment-author">{reply.author || c.commentsAnonymous}</span>
                      {reply.replyToUserName ? (
                        <span className="tt-reply-to">
                          {formatTemplate(c.commentsReplyTo, { name: reply.replyToUserName })}
                        </span>
                      ) : null}
                      {replyTime ? <span className="tt-comment-time">{replyTime}</span> : null}
                    </div>
                    <div className="tt-comment-content">{reply.content}</div>
                    <div className="tt-comment-actions">
                      {reply.diggCount > 0 ? (
                        <span className="tt-comment-likes">
                          {formatTemplate(c.commentsLikes, { count: reply.diggCount })}
                        </span>
                      ) : null}
                      <button
                        type="button"
                        className="tt-comment-action"
                        onClick={() => onReply({
                          commentId: comment.id,
                          replyId: reply.id,
                          author: reply.author,
                          replyUserId: reply.uid,
                        })}
                      >
                        {c.commentsReply}
                      </button>
                    </div>
                    {isReplyReply ? (
                      <ReplyEditor
                        target={replyTarget}
                        value={replyText}
                        busy={replyBusy}
                        error={replyError}
                        c={c}
                        onChange={onReplyText}
                        onSubmit={onSubmitReply}
                        onCancel={onCancelReply}
                      />
                    ) : null}
                  </div>
                </div>
              );
            })}
            {repliesState.loadMoreError ? (
              <div className="tt-replies-state is-error" role="alert">
                <span>{repliesState.loadMoreError}</span>
                <button
                  type="button"
                  className="tt-comment-action"
                  onClick={() => void store.loadCommentReplies(comment.id, repliesState.nextOffset, true)}
                >
                  {c.commentsRetry}
                </button>
              </div>
            ) : null}
            {repliesState.hasMore ? (
              <button
                type="button"
                className="tt-comment-more"
                disabled={repliesState.loadingMore}
                onClick={() => void store.loadCommentReplies(comment.id, repliesState.nextOffset, true)}
              >
                {repliesState.loadingMore ? c.commentsLoadingMore : c.commentsLoadMoreReplies}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function CommentsModal({ store, state, c }) {
  const { comments, account } = state;
  const [expanded, setExpanded] = React.useState({});
  const [replyTarget, setReplyTarget] = React.useState(null);
  const [replyText, setReplyText] = React.useState('');
  const [replyBusy, setReplyBusy] = React.useState(false);
  const [replyError, setReplyError] = React.useState('');
  const [commentText, setCommentText] = React.useState('');
  const [commentBusy, setCommentBusy] = React.useState(false);
  const [commentError, setCommentError] = React.useState('');
  const closeRef = React.useRef(null);

  React.useEffect(() => {
    if (!state.commentsOpen) return undefined;
    setExpanded({});
    setReplyTarget(null);
    setReplyText('');
    setReplyError('');
    setCommentText('');
    setCommentError('');
    const previous = document.activeElement;
    const timer = setTimeout(() => {
      try {
        closeRef.current?.focus();
      } catch {
        /* focus is optional */
      }
    }, 0);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        store.closeComments();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      try {
        if (previous && typeof previous.focus === 'function') previous.focus();
      } catch {
        /* ignore */
      }
    };
  }, [state.commentsOpen, comments.itemId, store]);

  if (!state.commentsOpen) return null;

  const startReply = (target) => {
    if (!account.loggedIn) {
      store.closeComments();
      store.setAccountModalOpen(true);
      return;
    }
    setReplyTarget(target);
    setReplyText('');
    setReplyError('');
  };

  const cancelReply = () => {
    setReplyTarget(null);
    setReplyText('');
    setReplyError('');
  };

  const submitReply = async () => {
    if (!replyTarget || !replyText.trim() || replyBusy) return;
    setReplyBusy(true);
    setReplyError('');
    try {
      await store.replyToComment({
        itemId: comments.itemId || state.selectedItem?.id || '',
        commentId: replyTarget.commentId,
        content: replyText.trim(),
        replyCommentId: replyTarget.replyId || '',
        replyUserId: replyTarget.replyId ? (replyTarget.replyUserId || '') : '',
      });
      setExpanded((previous) => ({ ...previous, [replyTarget.commentId]: true }));
      cancelReply();
      store.setNotice(c.commentsReplySuccess, 'success');
    } catch (error) {
      setReplyError(error?.message || c.commentsReplyError);
    } finally {
      setReplyBusy(false);
    }
  };

  const submitComment = async () => {
    if (!commentText.trim() || commentBusy) return;
    setCommentBusy(true);
    setCommentError('');
    try {
      await store.postComment({
        itemId: comments.itemId || state.selectedItem?.id || '',
        content: commentText.trim(),
      });
      setCommentText('');
      store.setNotice(c.commentsPostSuccess, 'success');
    } catch (error) {
      setCommentError(error?.message || c.commentsPostError);
    } finally {
      setCommentBusy(false);
    }
  };

  const toggleReplies = (commentId) => {
    setExpanded((previous) => {
      const next = { ...previous, [commentId]: !previous[commentId] };
      if (next[commentId] && !state.commentReplies[commentId]) {
        void store.loadCommentReplies(commentId, 0, false);
      }
      return next;
    });
  };

  const commentsCount = comments.total || comments.items.length;
  return (
    <div
      className="tt-modal-layer tt-comments-layer"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) store.closeComments();
      }}
    >
      <div
        className="tt-modal tt-comments-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tt-comments-title"
      >
        <div className="tt-modal-head">
          <div>
            <h2 className="tt-modal-title" id="tt-comments-title">{c.commentsTitle}</h2>
            <p className="tt-modal-sub">{formatTemplate(c.commentsCount, { count: commentsCount })}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="tt-icon-btn tt-modal-close"
            aria-label={c.commentsCloseAria}
            title={c.commentsCloseAria}
            onClick={() => store.closeComments()}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="tt-comments-body">
          {account.loggedIn ? (
            <form
              className="tt-comment-form"
              onSubmit={(event) => {
                event.preventDefault();
                void submitComment();
              }}
            >
              <div className="tt-comment-form-title">{c.commentsWriteTitle}</div>
              <textarea
                className="tt-reply-textarea"
                value={commentText}
                rows={3}
                maxLength={1000}
                disabled={commentBusy}
                placeholder={c.commentsWritePlaceholder}
                aria-label={c.commentsWritePlaceholder}
                onChange={(event) => setCommentText(event.target.value)}
              />
              {commentError ? (
                <div className="tt-reply-error" role="alert">{commentError}</div>
              ) : null}
              <div className="tt-comment-form-actions">
                <button
                  type="submit"
                  className="tt-primary-btn"
                  disabled={commentBusy || !commentText.trim()}
                >
                  {commentBusy ? <span className="tt-spinner" /> : <Icon name="message" size={13} />}
                  <span>{commentBusy ? c.commentsPosting : c.commentsSubmit}</span>
                </button>
              </div>
            </form>
          ) : null}
          {!account.loggedIn ? (
            <div className="tt-comments-login">
              <span>{c.commentsLoginRequired}</span>
              <button
                type="button"
                className="tt-ghost-btn"
                onClick={() => {
                  store.closeComments();
                  store.setAccountModalOpen(true);
                }}
              >
                {c.commentsLogin}
              </button>
            </div>
          ) : null}
          {comments.status === 'loading' ? (
            <div className="tt-comments-state">
              <span className="tt-spinner" />
              <span>{c.commentsLoading}</span>
            </div>
          ) : null}
          {comments.status === 'error' ? (
            <div className="tt-comments-state is-error" role="alert">
              <span>{comments.error || c.commentsError}</span>
              <button type="button" className="tt-ghost-btn" onClick={() => store.retryComments()}>
                {c.commentsRetry}
              </button>
            </div>
          ) : null}
          {comments.status === 'ready' && comments.items.length === 0 ? (
            <div className="tt-comments-state">{c.commentsEmpty}</div>
          ) : null}
          {comments.items.map((comment) => (
            <CommentItem
              key={comment.id}
              store={store}
              comment={comment}
              replies={state.commentReplies[comment.id]}
              expanded={Boolean(expanded[comment.id])}
              replyTarget={replyTarget}
              replyText={replyText}
              replyBusy={replyBusy}
              replyError={replyError}
              c={c}
              lang={state.lang}
              onReply={startReply}
              onReplyText={setReplyText}
              onSubmitReply={submitReply}
              onCancelReply={cancelReply}
              onToggleReplies={toggleReplies}
            />
          ))}
          {comments.loadMoreError ? (
            <div className="tt-comments-state is-error" role="alert">
              <span>{comments.loadMoreError}</span>
              <button type="button" className="tt-ghost-btn" onClick={() => store.loadMoreComments()}>
                {c.commentsRetry}
              </button>
            </div>
          ) : null}
          {comments.status === 'ready' && comments.hasMore ? (
            <button
              type="button"
              className="tt-comments-more"
              disabled={comments.loadingMore}
              onClick={() => store.loadMoreComments()}
            >
              {comments.loadingMore ? c.commentsLoadingMore : c.commentsLoadMore}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Toast({ notice, onDismiss }) {
  if (!notice) return null;
  return (
    <button
      type="button"
      className={`tt-toast is-${notice.tone || 'info'}`}
      onClick={onDismiss}
      title={notice.text}
    >
      <span className="tt-toast-dot" />
      <span>{notice.text}</span>
    </button>
  );
}

export function ToutiaoWorkspace({ store }) {
  const state = useStoreState(store);
  const c = getCopy(state.lang);
  const now = useTick(true, 30_000);

  React.useEffect(() => {
    store.ensureLoaded();
  }, [store]);

  React.useEffect(() => {
    if (!state.prefs.autoRefresh) return undefined;
    const intervalMs = Math.max(10, Number(state.prefs.refreshInterval) || 60) * 1000;
    const tick = () => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        void store.refreshFeed({ notify: false, merge: true });
      }
    };
    const timer = setInterval(tick, intervalMs);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        const fetchedAt = store.getState().feed.fetchedAt;
        if (!fetchedAt || Date.now() - fetchedAt >= intervalMs) {
          void store.refreshFeed({ notify: false, merge: true });
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [state.prefs.autoRefresh, state.prefs.refreshInterval, store]);

  const refreshing = state.feed.status === 'loading' || state.feed.status === 'refreshing';
  const autoAria = formatTemplate(c.autoAria, { seconds: state.prefs.refreshInterval });
  const autoTitle = `${autoAria} · ${state.prefs.autoRefresh ? c.autoOn : c.autoOff}`;
  const accountTitle = `${c.accountAria} · ${state.account.loggedIn
    ? (state.account.user?.nickname || c.accountLogged)
    : c.accountGuest}`;
  return (
    <div className="tt-root">
      <PluginStyles />
      <header className="tt-topbar">
        <div className="tt-brand">
          <span className="tt-brand-mark"><Icon name="news" size={16} /></span>
          <span className="tt-brand-name">{c.brand}</span>
          <span className="tt-brand-sub">{c.brandSub}</span>
        </div>
        <span className="tt-crumb">
          <span className="tt-crumb-sep">/</span>
          <span>{c.newsTitle}</span>
        </span>
        <div className="tt-topbar-spacer" />
        <button
          type="button"
          className={`tt-top-btn tt-top-icon tt-auto-btn${state.prefs.autoRefresh ? ' is-on' : ''}`}
          aria-pressed={state.prefs.autoRefresh}
          aria-label={autoAria}
          title={autoTitle}
          onClick={() => store.toggleAutoRefresh()}
        >
          <Icon name="clock" size={16} />
          {state.prefs.autoRefresh ? <span className="tt-icon-dot is-on" aria-hidden="true" /> : null}
        </button>
        <button
          type="button"
          className="tt-top-btn tt-top-icon"
          aria-label={c.refreshAria}
          title={c.refreshAria}
          disabled={refreshing}
          onClick={() => void store.refreshFeed({ notify: true })}
        >
          <Icon name="refresh" size={14} className={refreshing ? 'tt-spin' : ''} />
        </button>
        <button
          type="button"
          className={`tt-account-btn${state.account.loggedIn ? ' is-logged' : ''}`}
          aria-label={c.accountAria}
          aria-haspopup="dialog"
          title={accountTitle}
          onClick={() => store.setAccountModalOpen(true)}
        >
          <AccountAvatar user={state.account.user} size={16} />
          {state.account.loggedIn ? <span className="tt-account-dot is-on" aria-hidden="true" /> : null}
        </button>
        <button
          type="button"
          className="tt-top-btn tt-top-icon"
          aria-label={c.settingsOpenAria}
          aria-haspopup="dialog"
          title={c.settingsOpenAria}
          onClick={() => store.setSettingsOpen(true)}
        >
          <Icon name="gear" size={14} />
        </button>
      </header>
      <div className="tt-body">
        <section className="tt-agent" aria-label={c.leftPaneLabel}>
          <AgentPane store={store} state={state} c={c} now={now} />
        </section>
        <aside className="tt-news" aria-label={c.rightPaneLabel}>
          <NewsPane store={store} state={state} c={c} now={now} />
        </aside>
      </div>
      <AccountModal store={store} state={state} c={c} />
      <CommentsModal store={store} state={state} c={c} />
      <SettingsSheet store={store} />
      <Toast notice={state.notice} onDismiss={() => store.dismissNotice()} />
    </div>
  );
}
