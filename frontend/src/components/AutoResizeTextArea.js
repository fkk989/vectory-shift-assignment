import { forwardRef, useEffect, useRef } from 'react';

export const AutoResizeTextarea = forwardRef(({
    value,
    onChange,
    minRows = 2,
    ...props
}, ref) => {
    const localRef = useRef(null);
    const textareaRef = ref || localRef;

    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;

        el.style.height = 'auto'; // reset
        el.style.height = `${Math.min(el.scrollHeight, props?.maxHeight || 100)}px`; // grow
    }, [value]);

    return (
        <textarea
            ref={textareaRef}
            value={value}
            onChange={onChange}
            rows={minRows}
            style={{
                width: '100%',

            }}
            {...props}
        />
    );
});
