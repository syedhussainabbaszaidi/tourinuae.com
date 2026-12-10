'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function ClientNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as Element | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || /^(mailto:|tel:|sms:|javascript:)/i.test(rawHref)) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      if (/\.(?:pdf|zip|jpg|jpeg|png|webp|svg|xml|txt|mp4|mp3)$/i.test(url.pathname)) return;

      event.preventDefault();
      router.push(url.pathname + url.search + url.hash);
    }

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [router, pathname]);

  useEffect(() => {
    document.body.classList.remove('lock');
    document.querySelectorAll('.on').forEach((element) => {
      element.classList.remove('on');
      if (element.hasAttribute('aria-hidden')) element.setAttribute('aria-hidden', 'true');
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.dispatchEvent(new CustomEvent('tourinuae:pagechange'));
  }, [pathname]);

  return null;
}
