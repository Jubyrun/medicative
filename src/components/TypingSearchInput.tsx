'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TypingSearchInputProps {
    as?: 'input' | 'textarea';
    id?: string;
    name?: string;
    value: string;
    onChange: (value: string) => void;
    phrases: string[];
    defaultPlaceholder: string;
    rows?: number;
    maxLength?: number;
    required?: boolean;
    type?: string;
}

function segmentText(text: string): string[] {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
        const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
        return Array.from(segmenter.segment(text), (part) => part.segment);
    }
    return Array.from(text);
}

export default function TypingSearchInput({
    as = 'input',
    id,
    name,
    value,
    onChange,
    phrases,
    defaultPlaceholder,
    rows = 3,
    maxLength,
    required,
    type = 'search',
}: TypingSearchInputProps) {
    const [animatedPlaceholder, setAnimatedPlaceholder] = useState<string>(defaultPlaceholder);
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setAnimatedPlaceholder(defaultPlaceholder);
            return;
        }
        if (isFocused || value.trim() !== '' || phrases.length === 0) {
            setAnimatedPlaceholder(defaultPlaceholder);
            return;
        }

        const segmented = phrases.map((p) => segmentText(p));
        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;
        let cancelled = false;

        const schedule = (delay: number) => {
            if (cancelled) {
                return;
            }
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
            timerRef.current = window.setTimeout(tick, delay);
        };

        const tick = () => {
            if (cancelled) {
                return;
            }

            const glyphs = segmented[phraseIndex];

            if (!deleting) {
                charIndex += 1;
                const partial = glyphs.slice(0, charIndex).join('');
                if (charIndex < glyphs.length) {
                    setAnimatedPlaceholder(`${partial}|`);
                    schedule(55);
                } else {
                    setAnimatedPlaceholder(partial);
                    deleting = true;
                    schedule(1650);
                }
                return;
            }

            charIndex -= 1;
            if (charIndex > 0) {
                setAnimatedPlaceholder(`${glyphs.slice(0, charIndex).join('')}|`);
                schedule(28);
            } else {
                setAnimatedPlaceholder('');
                deleting = false;
                phraseIndex = (phraseIndex + 1) % segmented.length;
                schedule(340);
            }
        };

        setAnimatedPlaceholder('');
        schedule(380);

        return () => {
            cancelled = true;
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, [defaultPlaceholder, isFocused, phrases, value]);

    if (as === 'textarea') {
        return (
            <textarea
                id={id}
                name={name}
                rows={rows}
                maxLength={maxLength}
                required={required}
                value={value}
                placeholder={animatedPlaceholder}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onChange={(e) => onChange(e.target.value)}
            />
        );
    }

    return (
        <input
            id={id}
            name={name}
            type={type}
            value={value}
            placeholder={animatedPlaceholder}
            autoComplete="off"
            required={required}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e) => onChange(e.target.value)}
        />
    );
}
