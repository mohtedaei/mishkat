'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_SITE_SETTINGS,
  type CmsSiteSettings,
  type MergedCmsData,
  type PublicCmsOverlay,
} from '@/lib/cms-types';
import {
  loadPublicCmsOverlay,
  mergeCmsOverlay,
  subscribeSiteSettings,
} from '@/lib/cms-store';

export function useCmsData(): MergedCmsData & { isSyncing: boolean } {
  const [liveSettings, setLiveSettings] = useState<CmsSiteSettings>(DEFAULT_SITE_SETTINGS);
  const [overlay, setOverlay] = useState<PublicCmsOverlay>({
    settings: null,
    platforms: {},
    scholars: {},
    books: {},
    hawza: {},
    media: [],
  });
  const [isSyncing, setIsSyncing] = useState<boolean>(true);

  const syncVersion = `${liveSettings.cacheVersion}:${liveSettings.dataVersion}`;

  useEffect(() => {
    const unsubscribe = subscribeSiteSettings((settings) => {
      setLiveSettings(settings);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let active = true;
    void loadPublicCmsOverlay()
      .then((res) => {
        if (!active) return;
        setOverlay(res);
      })
      .finally(() => {
        if (active) setIsSyncing(false);
      });
    return () => {
      active = false;
    };
  }, [syncVersion]);

  const merged = useMemo(() => {
    const combinedOverlay: PublicCmsOverlay = {
      ...overlay,
      settings: liveSettings,
    };
    return mergeCmsOverlay(combinedOverlay);
  }, [overlay, liveSettings]);

  return { ...merged, isSyncing };
}
