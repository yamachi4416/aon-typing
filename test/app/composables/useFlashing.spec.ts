describe('useFlashing', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('初期値はデフォルト値になる', () => {
    const source = ref(1)
    const { flash } = useFlashing({
      watchSource: source,
      valueGetter: (v) => v,
      defaultValue: 0,
      timeout: 100,
    })

    expect(flash.value).toBe(0)
  })

  it('変更した値が一時的にフラッシュされる', async () => {
    const source = ref(0)
    const { flash } = useFlashing({
      watchSource: source,
      valueGetter: (v) => v,
      defaultValue: 0,
      timeout: 100,
    })

    source.value++
    await nextTick()
    expect(flash.value).toBe(1)

    await vi.advanceTimersByTimeAsync(50)
    expect(flash.value).toBe(1)

    await vi.advanceTimersByTimeAsync(50)
    expect(flash.value).toBe(0)
  })

  it('フラッシュ中に再度変更されると新しい値でフラッシュし直す', async () => {
    const source = ref(0)
    const { flash } = useFlashing({
      watchSource: source,
      valueGetter: (v) => v,
      defaultValue: 0,
      timeout: 100,
    })

    source.value++
    await vi.advanceTimersByTimeAsync(60)
    expect(flash.value).toBe(1)

    source.value++
    await vi.advanceTimersByTimeAsync(60)
    expect(flash.value).toBe(2)

    await vi.advanceTimersByTimeAsync(40)
    expect(flash.value).toBe(0)
  })

  it.each([null, undefined])('値が%sの場合はデフォルト値になる', async (value) => {
    const source = ref(0)
    const { flash } = useFlashing({
      watchSource: source,
      valueGetter: () => value,
      defaultValue: 0,
      timeout: 100,
    })

    source.value++
    await nextTick()
    expect(flash.value).toBe(0)
  })

  it('abortで現在のフラッシュを中断できる', async () => {
    const source = ref(0)
    const { flash, abort } = useFlashing({
      watchSource: source,
      valueGetter: (v) => v,
      defaultValue: 0,
      timeout: 100,
    })

    source.value++
    await nextTick()
    expect(flash.value).toBe(1)
    expect(vi.getTimerCount()).toBe(1)

    abort()
    expect(flash.value).toBe(0)
    expect(vi.getTimerCount()).toBe(0)

    source.value++
    await nextTick()
    expect(flash.value).toBe(2)
    expect(vi.getTimerCount()).toBe(1)

    await vi.advanceTimersByTimeAsync(100)
    expect(flash.value).toBe(0)
  })

  it('stopで以降のフラッシュを停止できる', async () => {
    const source = ref(0)
    const { flash, stop } = useFlashing({
      watchSource: source,
      valueGetter: (v) => v,
      defaultValue: 0,
      timeout: 100,
    })

    source.value++
    await nextTick()
    expect(flash.value).toBe(1)
    expect(vi.getTimerCount()).toBe(1)

    stop()
    expect(flash.value).toBe(0)
    expect(vi.getTimerCount()).toBe(0)

    source.value++
    await nextTick()
    expect(flash.value).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('スコープ破棄時にフラッシュが停止する', async () => {
    const source = ref(0)
    const scope = effectScope()
    const { flash } = scope.run(() =>
      useFlashing({
        watchSource: source,
        valueGetter: (v) => v,
        defaultValue: 0,
        timeout: 100,
      }),
    )!

    source.value++
    await nextTick()
    expect(flash.value).toBe(1)
    expect(vi.getTimerCount()).toBe(1)

    scope.stop()
    expect(flash.value).toBe(0)
    expect(vi.getTimerCount()).toBe(0)

    source.value++
    await nextTick()
    expect(flash.value).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
  })
})
