import React, { useState } from 'react'
import { Image, ExternalLink, X, ZoomIn } from 'lucide-react'
import { NOTEBOOK_URL } from '../data/nlm-artifacts'

export default function NlmVisual({ src, title, caption }) {
    const [expanded, setExpanded] = useState(false)
    const [imgError, setImgError] = useState(false)

    if (imgError) {
        return (
            <div style={{
                background: 'var(--surface)', border: '1px dashed var(--border)', borderRadius: 'var(--r-lg)',
                padding: 'var(--sp-8)', textAlign: 'center', marginBottom: 'var(--sp-6)',
            }}>
                <Image size={32} color="var(--text-muted)" style={{ marginBottom: 8 }} />
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                    {title} — generating in NotebookLM
                </p>
                <a href={NOTEBOOK_URL} target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: '0.78rem', color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    View in NotebookLM <ExternalLink size={12} />
                </a>
            </div>
        )
    }

    return (
        <>
            {/* Lightbox */}
            {expanded && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 1000, background: 'hsla(230,30%,8%,0.92)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32,
                    cursor: 'zoom-out',
                }} onClick={() => setExpanded(false)}>
                    <button onClick={() => setExpanded(false)} style={{
                        position: 'absolute', top: 24, right: 24, background: 'hsla(0,0%,100%,0.15)',
                        border: 'none', borderRadius: '50%', width: 40, height: 40,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                    }}>
                        <X size={18} color="white" />
                    </button>
                    <img src={src} alt={title}
                        style={{ maxWidth: '95vw', maxHeight: '92vh', borderRadius: 'var(--r-lg)', objectFit: 'contain' }}
                        onClick={(e) => e.stopPropagation()} />
                </div>
            )}

            {/* Card */}
            <div style={{
                background: 'var(--surface-raised)', border: '1px solid var(--border)', borderRadius: 'var(--r-xl)',
                overflow: 'hidden', marginBottom: 'var(--sp-6)', transition: 'box-shadow 0.2s',
            }}>
                {/* NLM badge */}
                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '8px 16px', background: 'hsl(230, 45%, 97%)', borderBottom: '1px solid var(--border-light)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                            width: 6, height: 6, borderRadius: '50%', background: 'var(--green)',
                        }} />
                        <span style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700, color: 'var(--text-muted)' }}>
                            NotebookLM Infographic
                        </span>
                    </div>
                    <button
                        onClick={() => setExpanded(true)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none',
                            cursor: 'pointer', fontSize: '0.68rem', color: 'var(--primary-muted)', fontWeight: 600,
                        }}
                    >
                        <ZoomIn size={13} /> View Full Size
                    </button>
                </div>

                {/* Image */}
                <div style={{ cursor: 'zoom-in', position: 'relative' }} onClick={() => setExpanded(true)}>
                    <img
                        src={src}
                        alt={title}
                        onError={() => setImgError(true)}
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                </div>

                {/* Caption */}
                {caption && (
                    <div style={{
                        padding: '10px 16px', borderTop: '1px solid var(--border-light)',
                        fontSize: '0.75rem', color: 'var(--text-secondary)', fontStyle: 'italic',
                    }}>
                        {caption}
                    </div>
                )}
            </div>
        </>
    )
}
