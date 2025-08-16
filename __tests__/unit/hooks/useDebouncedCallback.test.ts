import { renderHook, act } from '@testing-library/react-native';
import { useDebouncedCallback } from '../../../hooks/useDebouncedCallback';

describe('useDebouncedCallback', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('debounces the callback', () => {
    const callback = jest.fn();
    const delay = 500;

    const { result } = renderHook(() => useDebouncedCallback(callback, delay));
    const debouncedFn = result.current;

    // Call the debounced function multiple times
    act(() => {
      debouncedFn('test1');
      debouncedFn('test2');
      debouncedFn('test3');
    });

    // Callback should not have been called yet
    expect(callback).not.toHaveBeenCalled();

    // Fast forward time
    act(() => {
      jest.advanceTimersByTime(delay);
    });

    // Callback should have been called once with the last value
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith('test3');
  });

  it('cancels previous timeout on new calls', () => {
    const callback = jest.fn();
    const delay = 500;

    const { result } = renderHook(() => useDebouncedCallback(callback, delay));
    const debouncedFn = result.current;

    // First call
    act(() => {
      debouncedFn('test1');
    });

    // Advance time partially
    act(() => {
      jest.advanceTimersByTime(delay / 2);
    });

    // Second call
    act(() => {
      debouncedFn('test2');
    });

    // Advance time to original timeout
    act(() => {
      jest.advanceTimersByTime(delay / 2);
    });

    // Callback should not have been called yet
    expect(callback).not.toHaveBeenCalled();

    // Advance time to new timeout
    act(() => {
      jest.advanceTimersByTime(delay / 2);
    });

    // Callback should have been called once with the second value
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith('test2');
  });
}); 