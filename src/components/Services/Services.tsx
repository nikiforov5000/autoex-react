import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { useTranslation } from "react-i18next";
import "./Services.scss";
import ServiceItem from "../ServiceItem/ServiceItem";
import ServiceDetails from "../ServiceDetails/ServiceDetails";
import { services, type ServiceId } from "../../data/services";

/** Minimum horizontal travel (px) for a touch to count as a swipe. */
const SWIPE_MIN_X = 48;

const Services = () => {
  const { t } = useTranslation();
  const [selectedId, setSelectedId] = useState<ServiceId>(services[0].id);
  const selectedIndex = Math.max(
    services.findIndex((s) => s.id === selectedId),
    0
  );
  const selectedService = services[selectedIndex];

  // "More" arrow: shown while the tab row can still scroll to the right (phones).
  const listRef = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(false);

  const updateHasMore = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    setHasMore(list.scrollWidth - list.clientWidth - list.scrollLeft > 4);
  }, []);

  useEffect(() => {
    updateHasMore();
    window.addEventListener("resize", updateHasMore);
    return () => window.removeEventListener("resize", updateHasMore);
  }, [updateHasMore]);

  const scrollListBy = (dx: number) => {
    listRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  };

  const select = (index: number) => {
    const next = services[Math.min(Math.max(index, 0), services.length - 1)];
    setSelectedId(next.id);
    // Keep the active tab visible when it was chosen by swiping.
    const list = listRef.current;
    const tab = list?.children[index] as HTMLElement | undefined;
    if (list && tab && list.scrollWidth > list.clientWidth) {
      const left = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
      list.scrollTo({ left, behavior: "smooth" });
    }
  };

  // Swiping the description left/right moves to the next/previous service.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: TouchEvent) => {
    const touch = e.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    const touch = e.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN_X || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    select(selectedIndex + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="section section-services">
      <div className="wrapper">
        <div className={`item-list-wrap${hasMore ? " has-more" : ""}`}>
          <div className="item-list" ref={listRef} onScroll={updateHasMore}>
            {services.map((service, index) => (
              <ServiceItem
                key={service.id}
                service={service}
                onClick={() => select(index)}
                isSelected={service.id === selectedId}
              />
            ))}
          </div>
          {hasMore && (
            <button
              type="button"
              className="item-list-more"
              aria-label={t("services.more")}
              onClick={() =>
                scrollListBy(listRef.current ? listRef.current.clientWidth * 0.6 : 200)
              }
            >
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path
                  d="M6 3l5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
        <div
          className="service-details-swipe"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <ServiceDetails key={selectedService.id} service={selectedService} />
        </div>
      </div>
    </section>
  );
};

export default Services;
