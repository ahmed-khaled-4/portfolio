import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import SaleFlow from './demos/SaleFlow';
import SyncRace from './demos/SyncRace';
import EventStream from './demos/EventStream';
import Monitor from './demos/Monitor';
import Campus from './demos/Campus';
import AgentReview from './demos/AgentReview';
import { profile, projects, smallerProjects } from '../data';
import { canAnimate, gsap, isTravelling, registerSlides, ScrollTrigger, scrollBy, scrollTo } from '../scroll';

const demos = {
  cashier: SaleFlow,
  predicore: SyncRace,
  workhub: EventStream,
  qassem: Monitor,
  iot: Campus,
  ai: AgentReview,
};
const slides = [...Object.keys(demos), 'smaller'];
const LAST = slides.length - 1;

// With room to spare, scrolling down the page moves the slides sideways.
// Otherwise the row is an ordinary swipeable strip.
const PINNED = '(min-width: 1000px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';

const ProjectSlide = ({ id, running }) => {
  const project = projects[id];
  const Demo = demos[id];
  const link = project.live || project.code;
  return (
    <>
      <div className="slide-text">
        <h3>{project.title}</h3>
        <div>
          <p className="slide-period">{project.period}</p>
          <p className="slide-summary">{project.summary}</p>
          <p className="slide-tech">{project.skills.map((s) => s.replace(/ /g, '\u00a0')).join(', ')}</p>
          {link && (
            <a className="slide-link" href={link} target="_blank" rel="noopener noreferrer">
              {project.live ? 'Open the live site' : 'View the code'}
              <span className="sr-only"> for {project.title}</span>
              <HiArrowRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <div className="slide-demo">
        <Demo running={running} />
      </div>
    </>
  );
};

const SmallerSlide = () => (
  <>
    <div className="slide-text">
      <h3>And a few smaller ones</h3>
      <a className="slide-link" href={profile.github} target="_blank" rel="noopener noreferrer">
        Everything on GitHub
        <HiArrowRight aria-hidden="true" />
      </a>
    </div>
    <ul className="smaller">
      {smallerProjects.map((project) => {
        const body = (
          <>
            <strong>{project.title}</strong>
            <span>{project.summary}</span>
            {project.url && <HiArrowRight aria-hidden="true" />}
          </>
        );
        return (
          <li key={project.title}>
            {project.url ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  </>
);

const Projects = () => {
  const root = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const show = useRef(() => {});
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  const goTo = useCallback((index) => show.current(Math.max(0, Math.min(LAST, index))), []);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    seen.observe(viewport.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    registerSlides((id) => {
      const index = slides.indexOf(id.replace('project-', ''));
      if (index < 0) return false;
      goTo(index);
      return true;
    });
    return () => registerSlides(null);
  }, [goTo]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(PINNED, () => {
      const distance = () => track.current.scrollWidth - viewport.current.clientWidth;
      let settled = 0;
      let timer = 0;
      let held = false;

      const slide = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => {
            const place = progress * LAST;
            setActive(Math.round(place));
            bar.current.style.transform = `scaleX(${(place + 1) / slides.length})`;
            clearTimeout(timer);
            if (progress > 0 && progress < 1) timer = setTimeout(() => settle(place), 130);
            else settled = Math.round(place);
          },
        },
      });
      const { scrollTrigger } = slide;
      const offsetOf = (index) =>
        scrollTrigger.start + ((scrollTrigger.end - scrollTrigger.start) * index) / LAST;

      show.current = (index) => {
        settled = index;
        const near = Math.abs(scrollTrigger.progress * LAST - index);
        const inside = scrollTrigger.progress > 0 && scrollTrigger.progress < 1;
        scrollTo(offsetOf(index), { duration: inside ? 0.7 + near * 0.15 : 1.4 });
      };
      // Once scrolling stops, finish the move in the direction it was going.
      function settle(place) {
        if (held || isTravelling()) return;
        const moved = place - settled;
        if (Math.abs(place - Math.round(place)) < 0.004) {
          settled = Math.round(place);
          return;
        }
        if (Math.abs(moved) < 0.05) goTo(settled);
        else goTo(moved > 0 ? Math.ceil(place) : Math.floor(place));
      }

      gsap.utils.toArray('.slide', track.current).forEach((el) => {
        const inside = gsap.utils.selector(el);
        const across = { trigger: el, containerAnimation: slide, scrub: true };
        gsap.fromTo(
          inside('.slide-body'),
          { scale: 0.9 },
          { scale: 1, ease: 'none', scrollTrigger: { ...across, start: 'left right', end: 'center center' } }
        );
        gsap.fromTo(
          inside('.slide-text h3'),
          { x: 160 },
          { x: 0, ease: 'none', scrollTrigger: { ...across, start: 'left 90%', end: 'center center' } }
        );
      });

      // Sideways wheel and trackpad movement, and dragging, all become scroll.
      const el = viewport.current;
      const perPixel = () => (scrollTrigger.end - scrollTrigger.start) / distance();
      const onWheel = (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        scrollBy(e.deltaX * perPixel());
      };
      let from = null;
      const onDown = (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        from = e.clientX;
      };
      const onMove = (e) => {
        if (from === null || (!held && Math.abs(e.clientX - from) < 6)) return;
        held = true;
        el.classList.add('is-held');
        scrollBy((from - e.clientX) * perPixel());
        from = e.clientX;
      };
      const onUp = () => {
        from = null;
        if (!held) return;
        held = false;
        el.classList.remove('is-held');
        settle(scrollTrigger.progress * LAST);
        // Letting go over a link shouldn't open it.
        const swallow = (e) => {
          e.preventDefault();
          e.stopPropagation();
        };
        window.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
      };
      el.addEventListener('wheel', onWheel, { passive: false });
      el.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);

      return () => {
        clearTimeout(timer);
        el.removeEventListener('wheel', onWheel);
        el.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
    });

    mm.add(`not all and ${PINNED}`, () => {
      const el = viewport.current;
      const step = () => (el.scrollWidth - el.clientWidth) / LAST;
      const onScroll = () => {
        const place = el.scrollLeft / (step() || 1);
        setActive(Math.round(place));
        bar.current.style.transform = `scaleX(${(place + 1) / slides.length})`;
      };
      show.current = (index) => {
        const box = el.getBoundingClientRect();
        if (box.top < 0 || box.bottom > window.innerHeight * 1.5) scrollTo(root.current);
        el.scrollTo({ left: step() * index, behavior: canAnimate() ? 'smooth' : 'auto' });
      };
      el.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => el.removeEventListener('scroll', onScroll);
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [goTo]);

  useEffect(() => {
    if (!inView) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') goTo(active + 1);
      if (e.key === 'ArrowLeft') goTo(active - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, goTo, inView]);

  const animate = inView && canAnimate();

  return (
    <section id="projects" className="projects" ref={root} style={{ '--slides': slides.length }} tabIndex={-1}>
      <div className="stage">
        <div className="stage-head">
          <h2>Projects</h2>
          <div className="stage-controls">
            <p>
              {active + 1} of {slides.length}
            </p>
            <button type="button" aria-label="Previous project" disabled={active === 0} onClick={() => goTo(active - 1)}>
              <HiArrowLeft size={22} />
            </button>
            <button type="button" aria-label="Next project" disabled={active === LAST} onClick={() => goTo(active + 1)}>
              <HiArrowRight size={22} />
            </button>
          </div>
        </div>
        <div className="viewport" ref={viewport}>
          <ul className="track" ref={track}>
            {slides.map((id, i) => (
              <li
                key={id}
                id={`project-${id}`}
                className={`slide slide-${id}`}
                onFocus={(e) => e.target.matches(':focus-visible') && i !== active && goTo(i)}
              >
                <article className="slide-body">
                  {id === 'smaller' ? <SmallerSlide /> : <ProjectSlide id={id} running={animate && i === active} />}
                </article>
              </li>
            ))}
          </ul>
        </div>
        <div className="stage-progress" aria-hidden="true">
          <span ref={bar} />
        </div>
      </div>
    </section>
  );
};

export default Projects;
