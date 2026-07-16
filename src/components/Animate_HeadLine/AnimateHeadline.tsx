// hooks/useAnimatedHeadline.ts
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useAnimatedHeadline = () => {
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      const el = document.querySelector('.selector4');
      const plugin = ($('.selector4') as any)?.animatedHeadline;

      if (el && typeof plugin === 'function') {
        plugin.call($('.selector4'), {
          animationType: 'rotate-3',
        });
        clearInterval(interval);
      }
    }, 200); // small delay for React to render

    return () => clearInterval(interval);
  }, [location.pathname]); // re-run on route change
};
