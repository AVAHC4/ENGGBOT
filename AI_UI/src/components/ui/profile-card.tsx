"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { User } from 'lucide-react';

function readAccountIdentity(nameProp?: string, handleProp?: string): { name: string; handle: string; email: string } {
  if (typeof window === 'undefined') {
    const fallbackName = nameProp?.trim() || 'User';
    const fallbackHandle = (handleProp || fallbackName).trim().toLowerCase().replace(/^@+/, '').replace(/\s+/g, '') || 'user';
    return { name: fallbackName, handle: fallbackHandle, email: '' };
  }

  let parsed: { username?: string; name?: string; email?: string } = {};
  try {
    const raw = localStorage.getItem('user_data');
    if (raw) parsed = JSON.parse(raw) || {};
  } catch { }

  const storedName = localStorage.getItem('user_name') || '';
  const email = parsed.email || localStorage.getItem('user_email') || '';
  const emailPrefix = email ? email.split('@')[0] : '';

  const resolvedName = (nameProp || parsed.username || parsed.name || storedName || emailPrefix || 'User').trim() || 'User';
  const resolvedHandle =
    (handleProp || parsed.username || resolvedName)
      .trim()
      .toLowerCase()
      .replace(/^@+/, '')
      .replace(/\s+/g, '') || 'user';

  return { name: resolvedName, handle: resolvedHandle, email };
}

export const ProfileCard = ({
  showAddMember = true,
  imageSrc,
  name,
  handle,
}: {
  showAddMember?: boolean;
  imageSrc?: string;
  name?: string;
  handle?: string;
}) => {
  const [identity, setIdentity] = useState<{ name: string; handle: string }>(() => {
    const fallbackName = name?.trim() || 'User';
    const fallbackHandle = (handle || fallbackName).trim().toLowerCase().replace(/^@+/, '').replace(/\s+/g, '') || 'user';
    return { name: fallbackName, handle: fallbackHandle };
  });

  useEffect(() => {
    let cancelled = false;

    const syncFromStorage = () => {
      const next = readAccountIdentity(name, handle);
      if (!cancelled) {
        setIdentity({ name: next.name, handle: next.handle });
      }
      return next.email;
    };

    const email = syncFromStorage();

    if (email && !name) {
      fetch(`/api/settings?email=${encodeURIComponent(email)}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (cancelled || !data?.settings?.username) return;
          const username = String(data.settings.username).trim();
          if (!username) return;
          const nextHandle = (handle || username).trim().toLowerCase().replace(/^@+/, '').replace(/\s+/g, '') || 'user';
          setIdentity({ name: username, handle: nextHandle });
        })
        .catch(() => { });
    }

    const onStorage = (event: StorageEvent) => {
      if (!event.key || event.key === 'user_data' || event.key === 'user_name' || event.key === 'user_email') {
        syncFromStorage();
      }
    };

    window.addEventListener('storage', onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener('storage', onStorage);
    };
  }, [name, handle]);

  return (
    <>
      <style>
        {`
          html, body {
            margin: 0;
            padding: 0;
            overflow-x: hidden;
            font-family: system-ui, sans-serif;
          }
          
          .hover-scale {
            transition: transform 700ms ease-out;
          }
          
          .hover-scale:hover {
            transform: scale(1.02);
          }
          
          .image-scale {
            transition: transform 700ms ease-out;
          }
          
          .image-container:hover .image-scale {
            transform: scale(1.03);
          }
          
          .hover-translate {
            transition: transform 500ms ease-out;
          }
          
          .hover-translate:hover {
            transform: translateX(4px);
          }
          
          .hover-scale-sm {
            transition: transform 500ms ease-out;
          }
          
          .hover-scale-sm:hover {
            transform: scale(1.1);
          }
        `}
      </style>

      <div className="w-full h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-black dark:to-zinc-950 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-lg dark:shadow-2xl dark:shadow-black/80 overflow-hidden hover-scale mx-4">
            <div className="relative overflow-hidden image-container">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt="Profile"
                  width={800}
                  height={800}
                  unoptimized
                  className="w-full aspect-square object-cover image-scale"
                />
              ) : (
                <div className="w-full aspect-square bg-gray-100 dark:bg-zinc-800 flex items-center justify-center image-scale">
                  <User className="w-24 h-24 text-gray-400 dark:text-zinc-500" aria-hidden="true" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/30 dark:from-black/60 to-transparent pointer-events-none"></div>
              <div className="absolute top-6 left-6">
                <h2 className={imageSrc ? "text-2xl font-medium text-white drop-shadow-lg" : "text-2xl font-medium text-gray-900 dark:text-white"}>{identity.name}</h2>
              </div>
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden hover-scale-sm ring-2 ring-gray-200 dark:ring-zinc-700 bg-gray-100 dark:bg-zinc-800 flex items-center justify-center">
                  {imageSrc ? (
                    <Image
                      src={imageSrc}
                      alt="Avatar"
                      width={32}
                      height={32}
                      unoptimized
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-4 h-4 text-gray-400 dark:text-zinc-500" aria-hidden="true" />
                  )}
                </div>
                <div className="hover-translate">
                  <div className="text-sm text-gray-700 dark:text-zinc-200">@{identity.handle}</div>
                  <div className="text-xs text-gray-500 dark:text-zinc-500">12m ago</div>
                </div>
              </div>
              {showAddMember && (
                <button
                  onClick={() => console.log('Add member clicked')}
                  className="bg-gray-900 dark:bg-zinc-800 text-white dark:text-zinc-100 rounded-lg px-4 py-2 text-sm font-medium
                           transition-all duration-500 ease-out transform hover:scale-105 
                           hover:bg-gray-800 dark:hover:bg-zinc-700
                           active:scale-95 hover:shadow-md dark:hover:shadow-lg dark:hover:shadow-black/50"
                >
                  + Add member
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileCard;
