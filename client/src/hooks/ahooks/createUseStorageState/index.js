import { useState } from 'react';
import useEventListener from '../useEventListener';
import useMemoizedFn from '../useMemoizedFn';
import useUpdateEffect from '../useUpdateEffect';
import { isFunction, isUndef } from '../utils';

export const SYNC_STORAGE_EVENT_NAME = 'AHOOKS_SYNC_STORAGE_EVENT_NAME';

export function createUseStorageState(getStorage) {
  function useStorageState(key, options = {}) {
    let storage;

    const {
      listenStorageChange = false,
      onError = (e) => {
        console.error(e);
      },
    } = options;

    try {
      storage = getStorage();
    } catch (err) {
      onError(err);
    }

    const serializer = (value) => {
      if (options.serializer) {
        return options.serializer(value);
      }
      return JSON.stringify(value);
    };

    const deserializer = (value) => {
      if (options.deserializer) {
        return options.deserializer(value);
      }
      return JSON.parse(value);
    };

    function getStoredValue() {
      try {
        const raw = storage && storage.getItem(key);
        if (raw) {
          return deserializer(raw);
        }
      } catch (e) {
        onError(e);
      }

      if (isFunction(options.defaultValue)) {
        return options.defaultValue();
      }

      return options.defaultValue;
    }

    const [state, setState] = useState(getStoredValue);

    useUpdateEffect(() => {
      setState(getStoredValue());
    }, [key]);

    const updateState = (value) => {
      const currentState = isFunction(value) ? value(state) : value;

      if (!listenStorageChange) {
        setState(currentState);
      }

      try {
        let newValue = null;
        const oldValue = storage && storage.getItem(key);

        if (isUndef(currentState)) {
          storage && storage.removeItem(key);
        } else {
          newValue = serializer(currentState);
          storage && storage.setItem(key, newValue);
        }

        dispatchEvent(
          new CustomEvent(SYNC_STORAGE_EVENT_NAME, {
            detail: {
              key,
              newValue,
              oldValue,
              storageArea: storage,
            },
          })
        );
      } catch (e) {
        onError(e);
      }
    };

    const syncState = (event) => {
      if (event.key !== key || event.storageArea !== storage) {
        return;
      }

      setState(getStoredValue());
    };

    const syncStateFromCustomEvent = (event) => {
      syncState(event.detail);
    };

    // from another document (tab)
    useEventListener('storage', syncState, {
      enable: listenStorageChange,
    });

    // from same document
    useEventListener(SYNC_STORAGE_EVENT_NAME, syncStateFromCustomEvent, {
      enable: listenStorageChange,
    });

    return [state, useMemoizedFn(updateState)];
  }

  return useStorageState;
}