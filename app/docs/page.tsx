'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import AnimatedLogo from '@/components/AnimatedLogo';
import styles from './docs.module.css';

// Active code languages and versions
type Language = 'curl' | 'python' | 'node';
type ApiVersion = 'v1' | 'v2';
type ModelTier = 'fast' | 'hq' | 'pro';

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState<Language>('curl');
  const [apiVersion, setApiVersion] = useState<ApiVersion>('v1');
  const [modelTier, setModelTier] = useState<ModelTier>('pro');
  const [activeSection, setActiveSection] = useState<string>('introduction');

  const comingSoonRef = useRef<HTMLDivElement>(null);

  // Playground state
  const [model, setModel] = useState<string>('nano-banana-v1');
  const [prompt, setPrompt] = useState<string>('A glowing holographic puzzle piece floating in digital space, neon cyan light, 3d render');
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');
  const [resolution, setResolution] = useState<string>('1K');
  const [callbackUrl, setCallbackUrl] = useState<string>('');
  const [metadataInput, setMetadataInput] = useState<string>('{"order_id": "abc-123"}');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [responseJson, setResponseJson] = useState<string>('// Enter prompt and click Send Test Request to run a simulation');
  const [mediaResult, setMediaResult] = useState<string | null>(null);

  // Monitor scroll to highlight current section in sidebar
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'introduction', 
        'authentication', 
        'api-balance', 
        'api-images', 
        'api-i2i', 
        'api-jobs', 
        'concepts-webhooks', 
        'concepts-errors', 
        'gemini-sdk', 
        'coming-soon',
        'playground'
      ];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 60;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  // Simulate API Request
  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setProgress(0);
    setResponseJson('{\n  "job_id": "0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55",\n  "status": "queued",\n  "status_url": "/api/v1/jobs/0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55"\n}');
    setMediaResult(null);

    // Parse metadata
    let parsedMetadata = null;
    try {
      if (metadataInput.trim()) {
        parsedMetadata = JSON.parse(metadataInput);
      }
    } catch (e) {
      parsedMetadata = { error: "Invalid JSON metadata" };
    }

    // Animate loader bar
    const duration = 3000; // 3 seconds
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      const currentProgress = Math.min((step / steps) * 100, 100);
      setProgress(currentProgress);

      if (step === Math.floor(steps * 0.3)) {
        setResponseJson(JSON.stringify({
          job_id: '0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55',
          status: 'processing',
          created_at: new Date(Date.now() - 1000).toISOString(),
          started_at: new Date().toISOString(),
          finished_at: null,
          result: null,
          error: null
        }, null, 2));
      }

      if (step >= steps) {
        clearInterval(interval);
        setIsLoading(false);
        const isVideo = model === 'veo-v2';

        const finalResult = {
          job_id: '0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55',
          status: 'done',
          created_at: new Date(Date.now() - 3000).toISOString(),
          started_at: new Date(Date.now() - 2900).toISOString(),
          finished_at: new Date().toISOString(),
          result: {
            image_url: isVideo 
              ? 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' 
              : '/ipad_backgroud.webp'
          },
          error: null,
          metadata: parsedMetadata
        };

        setResponseJson(JSON.stringify(finalResult, null, 2));
        setMediaResult(isVideo ? 'video' : 'image');
      }
    }, intervalTime);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Derive model paths based on Selected Model Tier
  const getModelPaths = () => {
    switch (modelTier) {
      case 'fast':
        return {
          textPath: '/v1/nb/text-generations',
          urlPath: '/v1/nb/url-generations',
          modelName: 'nano-banana-v1',
          resLimit: '1K (Fixed)'
        };
      case 'hq':
        return {
          textPath: '/v1/nb2/text-generations',
          urlPath: '/v1/nb2/url-generations',
          modelName: 'nano-banana-v2',
          resLimit: '1K, 2K, 4K'
        };
      case 'pro':
      default:
        return {
          textPath: '/v1/text-generations',
          urlPath: '/v1/url-generations',
          modelName: 'nano-banana-pro',
          resLimit: '1K, 2K, 4K (Images) / 720p, 1080p (Videos)'
        };
    }
  };

  const paths = getModelPaths();

  // Pre-formatted strings to prevent Next.js SSR parser confusion
  const cleanMetadata = metadataInput.replace(/\s+/g, '');
  const curlCallback = callbackUrl ? `,\n    "callback_url": "${callbackUrl}"` : '';
  const curlMetadata = metadataInput ? `,\n    "metadata": ${cleanMetadata}` : '';

  const pyCallback = callbackUrl ? `,\n        "callback_url": "${callbackUrl}"` : '';
  const pyMetadata = metadataInput ? `,\n        "metadata": ${cleanMetadata}` : '';

  const nodeCallback = callbackUrl ? `,\n    callback_url: "${callbackUrl}"` : '';
  const nodeMetadata = metadataInput ? `,\n    metadata: ${cleanMetadata}` : '';

  // Snippets configuration dynamically updated by tab states
  const codeSnippets = {
    curl: {
      gen: 'curl -X POST "https://api.puzzle.team' + paths.textPath + '" \\\n' +
           '  -H "Authorization: Bearer $PUZZLE_API_KEY" \\\n' +
           '  -H "Content-Type: application/json" \\\n' +
           '  -d \'{\n' +
           '    "model": "' + paths.modelName + '",\n' +
           '    "prompt": "' + prompt + '",\n' +
           '    "aspect_ratio": "' + aspectRatio + '",\n' +
           '    "resolution": "' + resolution + '"' + curlCallback + curlMetadata + '\n' +
           '  }\'',
      i2i: 'curl -X POST "https://api.puzzle.team' + paths.urlPath + '" \\\n' +
           '  -H "Authorization: Bearer $PUZZLE_API_KEY" \\\n' +
           '  -H "Content-Type: application/json" \\\n' +
           '  -d \'{\n' +
           '    "model": "' + paths.modelName + '",\n' +
           '    "prompt": "make it look like a watercolor painting",\n' +
           '    "aspect_ratio": "auto",\n' +
           '    "resolution": "' + resolution + '",\n' +
           '    "input_images_urls": [\n' +
           '      "https://example.com/photo-1.jpg"\n' +
           '    ]' + curlCallback + curlMetadata + '\n' +
           '  }\'',
      poll: 'curl -s https://api.puzzle.team/v1/jobs/0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55 \\\n' +
            '  -H "Authorization: Bearer $PUZZLE_API_KEY"',
      balance: 'curl -s https://api.puzzle.team/v1/balance \\\n' +
               '  -H "Authorization: Bearer $PUZZLE_API_KEY"'
    },
    python: {
      gen: 'import requests\n\n' +
           'resp = requests.post(\n' +
           '    "https://api.puzzle.team' + paths.textPath + '",\n' +
           '    headers={"Authorization": "Bearer YOUR_API_KEY"},\n' +
           '    json={\n' +
           '        "prompt": "' + prompt + '",\n' +
           '        "aspect_ratio": "' + aspectRatio + '",\n' +
           '        "resolution": "' + resolution + '",\n' +
           '        "model": "' + paths.modelName + '"' + pyCallback + pyMetadata + '\n' +
           '    },\n' +
           ')\n' +
           'print(resp.json())',
      i2i: 'import requests\n\n' +
           'resp = requests.post(\n' +
           '    "https://api.puzzle.team' + paths.urlPath + '",\n' +
           '    headers={"Authorization": "Bearer YOUR_API_KEY"},\n' +
           '    json={\n' +
           '        "prompt": "make it look like a watercolor painting",\n' +
           '        "aspect_ratio": "auto",\n' +
           '        "resolution": "' + resolution + '",\n' +
           '        "input_images_urls": [\n' +
           '            "https://example.com/photo-1.jpg"\n' +
           '        ],\n' +
           '        "model": "' + paths.modelName + '"' + pyCallback + pyMetadata + '\n' +
           '    },\n' +
           ')\n' +
           'print(resp.json())',
      poll: 'import requests\n\n' +
            'job = requests.get(\n' +
            '    "https://api.puzzle.team/v1/jobs/0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55",\n' +
            '    headers={"Authorization": "Bearer YOUR_API_KEY"},\n' +
            ').json()\n' +
            'print(job["status"])',
      balance: 'import requests\n\n' +
               'balance = requests.get(\n' +
               '    "https://api.puzzle.team/v1/balance",\n' +
               '    headers={"Authorization": "Bearer YOUR_API_KEY"},\n' +
               ').json()\n' +
               'print(balance["available_balance"])'
    },
    node: {
      gen: 'const resp = await fetch("https://api.puzzle.team' + paths.textPath + '", {\n' +
           '  method: "POST",\n' +
           '  headers: {\n' +
           '    "Authorization": "Bearer YOUR_API_KEY",\n' +
           '    "Content-Type": "application/json",\n' +
           '  },\n' +
           '  body: JSON.stringify({\n' +
           '    prompt: "' + prompt + '",\n' +
           '    aspectRatio: "' + aspectRatio + '",\n' +
           '    resolution: "' + resolution + '",\n' +
           '    model: "' + paths.modelName + '"' + nodeCallback + nodeMetadata + '\n' +
           '  }),\n' +
           '});\n' +
           'console.log(await resp.json());',
      i2i: 'const resp = await fetch("https://api.puzzle.team' + paths.urlPath + '", {\n' +
           '  method: "POST",\n' +
           '  headers: {\n' +
           '    "Authorization": "Bearer YOUR_API_KEY",\n' +
           '    "Content-Type": "application/json",\n' +
           '  },\n' +
           '  body: JSON.stringify({\n' +
           '    prompt: "make it look like a watercolor painting",\n' +
           '    aspectRatio: "auto",\n' +
           '    resolution: "' + resolution + '",\n' +
           '    input_images_urls: [\n' +
           '      "https://example.com/photo-1.jpg"\n' +
           '    ],\n' +
           '    model: "' + paths.modelName + '"' + nodeCallback + nodeMetadata + '\n' +
           '  }),\n' +
           '});\n' +
           'console.log(await resp.json());',
      poll: 'const resp = await fetch("https://api.puzzle.team/v1/jobs/0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55", {\n' +
            '  method: "GET",\n' +
            '  headers: {\n' +
            '    "Authorization": "Bearer YOUR_API_KEY",\n' +
            '  }\n' +
            '});\n' +
            'console.log(await resp.json());',
      balance: 'const resp = await fetch("https://api.puzzle.team/v1/balance", {\n' +
               '  method: "GET",\n' +
               '  headers: {\n' +
               '    "Authorization": "Bearer YOUR_API_KEY",\n' +
               '  }\n' +
               '});\n' +
               'console.log(await resp.json());'
    }
  };

  // Static SDK strings
  const sdkPythonSetup = 'pip install google-genai';

  const sdkPythonInit = 'from google import genai\n' +
                        'from google.genai import types\n\n' +
                        'client = genai.Client(\n' +
                        '    api_key="YOUR_PUZZLE_KEY",\n' +
                        '    http_options=types.HttpOptions(base_url="https://api.puzzle.team/v1/gemini"),\n' +
                        ')';

  const sdkPythonT2I = 'resp = client.models.generate_content(\n' +
                       '    model="gemini-2.5-flash-image",\n' +
                       '    contents="a glowing neon puzzle piece floating in digital space",\n' +
                       '    config=types.GenerateContentConfig(\n' +
                       '        response_modalities=["IMAGE"],\n' +
                       '        image_config=types.ImageConfig(aspect_ratio="16:9", image_size="2K"),\n' +
                       '    ),\n' +
                       ')\n\n' +
                       'image = resp.candidates[0].content.parts[0].inline_data.data  # raw PNG/WebP bytes\n' +
                       'open("out.png", "wb").write(image)';

  const sdkPythonI2I = 'from pathlib import Path\n\n' +
                       'resp = client.models.generate_content(\n' +
                       '    model="gemini-3-pro-image",\n' +
                       '    contents=[\n' +
                       '        types.Part.from_bytes(data=Path("input.png").read_bytes(), mime_type="image/png"),\n' +
                       '        "add a tiny glowing astronaut helmet",\n' +
                       '    ],\n' +
                       '    config=types.GenerateContentConfig(response_modalities=["IMAGE"]),\n' +
                       ')\n\n' +
                       'open("edited.png", "wb").write(resp.candidates[0].content.parts[0].inline_data.data)';

  const sdkPythonStream = 'stream = client.models.generate_content_stream(\n' +
                          '    model="gemini-2.5-flash-image",\n' +
                          '    contents="a watercolor banana wearing tiny sunglasses",\n' +
                          '    config=types.GenerateContentConfig(response_modalities=["IMAGE"]),\n' +
                          ')\n\n' +
                          'for chunk in stream:\n' +
                          '    for part in chunk.candidates[0].content.parts or []:\n' +
                          '        if part.inline_data and part.inline_data.data:\n' +
                          '            open("out.png", "ab").write(part.inline_data.data)';

  return (
    <div className={styles.docsContainer}>
      <Header />
      
      <div className={styles.layout}>
        {/* Sidebar Nav */}
        <aside className={styles.sidebar}>
          {/* Version Selector */}
          <div className={styles.versionSelectorContainer} style={{ marginBottom: '20px', padding: '0 8px' }}>
            <label className={styles.label} style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.6 }}>API Version</label>
            <div className={styles.versionTabs} style={{ display: 'flex', gap: '4px', marginTop: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', padding: '3px' }}>
              <button 
                onClick={() => setApiVersion('v1')} 
                style={{ flex: 1, padding: '6px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '12px', transition: 'all 0.3s', backgroundColor: apiVersion === 'v1' ? '#84E0F7' : 'transparent', color: apiVersion === 'v1' ? '#0D0D11' : '#FFFFFF', fontWeight: apiVersion === 'v1' ? '600' : 'normal' }}
              >
                v1 Stable
              </button>
              <button 
                onClick={() => setApiVersion('v2')} 
                style={{ flex: 1, padding: '6px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '12px', transition: 'all 0.3s', backgroundColor: apiVersion === 'v2' ? 'rgba(94, 234, 212, 0.2)' : 'transparent', color: '#5EEAD4', borderStyle: apiVersion === 'v2' ? 'solid' : 'none', borderWidth: '1px', borderColor: '#5EEAD4' }}
              >
                v2 Preview
              </button>
            </div>
          </div>

          <div className={styles.navGroup}>
            <span className={styles.groupTitle}>Getting Started</span>
            <div className={styles.navList}>
              <a 
                href="#introduction" 
                className={`${styles.navLink} ${activeSection === 'introduction' ? styles.navLinkActive : ''}`}
                onClick={(e) => handleNavClick(e, 'introduction')}
              >
                Introduction
              </a>
              <a 
                href="#authentication" 
                className={`${styles.navLink} ${activeSection === 'authentication' ? styles.navLinkActive : ''}`}
                onClick={(e) => handleNavClick(e, 'authentication')}
              >
                Authentication
              </a>
            </div>
          </div>

          {apiVersion === 'v1' ? (
            <>
              <div className={styles.navGroup}>
                <span className={styles.groupTitle}>API Reference</span>
                <div className={styles.navList}>
                  <a 
                    href="#api-balance" 
                    className={`${styles.navLink} ${activeSection === 'api-balance' ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, 'api-balance')}
                  >
                    Get Balance
                  </a>
                  <a 
                    href="#api-images" 
                    className={`${styles.navLink} ${activeSection === 'api-images' ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, 'api-images')}
                  >
                    Text-to-Image / Video
                  </a>
                  <a 
                    href="#api-i2i" 
                    className={`${styles.navLink} ${activeSection === 'api-i2i' ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, 'api-i2i')}
                  >
                    Image-to-Image (URL)
                  </a>
                  <a 
                    href="#api-jobs" 
                    className={`${styles.navLink} ${activeSection === 'api-jobs' ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, 'api-jobs')}
                  >
                    Retrieve Jobs
                  </a>
                </div>
              </div>

              <div className={styles.navGroup}>
                <span className={styles.groupTitle}>Concepts</span>
                <div className={styles.navList}>
                  <a 
                    href="#concepts-webhooks" 
                    className={`${styles.navLink} ${activeSection === 'concepts-webhooks' ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, 'concepts-webhooks')}
                  >
                    Webhooks
                  </a>
                  <a 
                    href="#concepts-errors" 
                    className={`${styles.navLink} ${activeSection === 'concepts-errors' ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, 'concepts-errors')}
                  >
                    Errors & Statuses
                  </a>
                </div>
              </div>

              <div className={styles.navGroup}>
                <span className={styles.groupTitle}>Integrations</span>
                <div className={styles.navList}>
                  <a 
                    href="#gemini-sdk" 
                    className={`${styles.navLink} ${activeSection === 'gemini-sdk' ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, 'gemini-sdk')}
                  >
                    Gemini SDK Compatibility
                  </a>
                  <a 
                    href="#playground" 
                    className={`${styles.navLink} ${activeSection === 'playground' ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, 'playground')}
                  >
                    Playground
                  </a>
                </div>
              </div>
            </>
          ) : (
            <div className={styles.navGroup}>
              <span className={styles.groupTitle}>v2 Preview Features</span>
              <div className={styles.navList}>
                <a 
                  href="#coming-soon" 
                  className={`${styles.navLink} ${activeSection === 'coming-soon' ? styles.navLinkActive : ''}`}
                  onClick={(e) => handleNavClick(e, 'coming-soon')}
                >
                  Coming Soon (v2)
                </a>
              </div>
            </div>
          )}
        </aside>

        {/* Documentation Content */}
        <main className={styles.content}>
          
          {apiVersion === 'v1' ? (
            <>
              {/* 1. Introduction */}
              <section id="introduction" className={styles.section}>
                <h1 className={styles.sectionTitle}>Introduction</h1>
                <p className={styles.paragraph}>
                  Welcome to the <strong>Puzzle API Reference</strong>. Puzzle is an inference provider designed to host and run Google's generative models—including <strong>Nano Banana</strong> (image generation) and <strong>Veo</strong> (video & high-definition generation)—at scale, and at pricing structures significantly below standard market rates.
                </p>
                <p className={styles.paragraph}>
                  All image and video generation jobs on Puzzle are executed <strong>asynchronously</strong>. When you request a generation, our cluster receives the task and instantly returns a <code>job_id</code>. You can retrieve results either by polling the job status endpoint or by registering a webhook listener.
                </p>
              </section>

              {/* 2. Authentication */}
              <section id="authentication" className={styles.section}>
                <h2 className={styles.sectionTitle}>Authentication</h2>
                <p className={styles.paragraph}>
                  To authorize requests to the Puzzle API, you must generate an API Key in your web dashboard and pass it as a Bearer token in the <code>Authorization</code> header of every request.
                </p>
                
                <div className={styles.codeContainer}>
                  <div className={styles.codeHeader}>
                    <span className={styles.groupTitle}>Authorization Header</span>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard('Authorization: Bearer YOUR_PUZZLE_API_KEY')}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>
                    Authorization: Bearer YOUR_PUZZLE_API_KEY
                  </pre>
                </div>

                <p className={styles.paragraph}>
                  You can also specify an optional <code>Idempotency-Key</code> header with a unique UUID string. Replaying the same key within 24 hours returns the original <code>job_id</code> without creating a duplicate job or charging your balance again.
                </p>
              </section>

              {/* 3. Get Balance */}
              <section id="api-balance" className={styles.section}>
                <h2 className={styles.sectionTitle}>Get Balance</h2>
                <p className={styles.paragraph}>
                  Check your account's available credits and balance in USD.
                </p>
                
                <div className={styles.endpointHeader}>
                  <span className={`${styles.methodBadge} ${styles.methodGet}`}>GET</span>
                  <span className={styles.endpointPath}>/v1/balance</span>
                </div>

                <div className={styles.codeContainer}>
                  <div className={styles.codeHeader}>
                    <div className={styles.codeTabs}>
                      <button className={`${styles.codeTab} ${activeTab === 'curl' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('curl')}>cURL</button>
                      <button className={`${styles.codeTab} ${activeTab === 'python' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('python')}>Python</button>
                      <button className={`${styles.codeTab} ${activeTab === 'node' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('node')}>Node.js</button>
                    </div>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(codeSnippets[activeTab].balance)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>
                    {codeSnippets[activeTab].balance}
                  </pre>
                </div>

                <h4 className={styles.groupTitle} style={{ marginTop: '16px' }}>Response Example</h4>
                <div className={styles.codeContainer} style={{ marginTop: '4px' }}>
                  <pre className={styles.codePre}>
{`{
  "available_balance": 42.50,
  "currency": "USD",
  "status": "active"
}`}
                  </pre>
                </div>
              </section>

              {/* Model Tier Selector Tabs */}
              <div style={{ marginTop: '40px', padding: '20px', background: 'rgba(132, 224, 247, 0.03)', borderRadius: '12px', border: '1px solid rgba(132, 224, 247, 0.1)' }}>
                <h3 style={{ fontSize: '15px', color: '#84E0F7', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Select Model Tier to Customize Reference Paths</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={() => setModelTier('fast')}
                    style={{ flex: 1, padding: '10px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '13px', transition: 'all 0.3s', backgroundColor: modelTier === 'fast' ? '#84E0F7' : 'rgba(255,255,255,0.05)', color: modelTier === 'fast' ? '#0D0D11' : '#FFFFFF', fontWeight: modelTier === 'fast' ? '600' : 'normal' }}
                  >
                    🚀 NanoBanana (Fast / 1K)
                  </button>
                  <button 
                    onClick={() => setModelTier('hq')}
                    style={{ flex: 1, padding: '10px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '13px', transition: 'all 0.3s', backgroundColor: modelTier === 'hq' ? '#84E0F7' : 'rgba(255,255,255,0.05)', color: modelTier === 'hq' ? '#0D0D11' : '#FFFFFF', fontWeight: modelTier === 'hq' ? '600' : 'normal' }}
                  >
                    ✨ NanoBanana 2 (HQ / 4K)
                  </button>
                  <button 
                    onClick={() => setModelTier('pro')}
                    style={{ flex: 1, padding: '10px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '13px', transition: 'all 0.3s', backgroundColor: modelTier === 'pro' ? '#84E0F7' : 'rgba(255,255,255,0.05)', color: modelTier === 'pro' ? '#0D0D11' : '#FFFFFF', fontWeight: modelTier === 'pro' ? '600' : 'normal' }}
                  >
                    👑 Pro / Veo-v2 (Top Tier)
                  </button>
                </div>
                <p style={{ fontSize: '12px', marginTop: '10px', opacity: 0.7 }}>
                  Currently showing endpoint paths and parameters customized for <strong>{paths.modelName}</strong>.
                </p>
              </div>

              {/* 4. Text-to-Image / Video */}
              <section id="api-images" className={styles.section}>
                <h2 className={styles.sectionTitle}>Generate from Text ({paths.modelName})</h2>
                <p className={styles.paragraph}>
                  Create an asynchronous text-to-image or text-to-video generation using <code>{paths.modelName}</code>.
                </p>
                
                <div className={styles.endpointHeader}>
                  <span className={`${styles.methodBadge} ${styles.methodPost}`}>POST</span>
                  <span className={styles.endpointPath}>{paths.textPath}</span>
                </div>

                {/* Params Table */}
                <table className={styles.paramsTable}>
                  <thead className={styles.tableHeader}>
                    <tr>
                      <th>Parameter</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={styles.tableRow}>
                      <td>
                        <span className={styles.paramName}>model</span>
                        <span className={styles.paramReq}>required</span>
                      </td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>The model to use: <code>{paths.modelName}</code>.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td>
                        <span className={styles.paramName}>prompt</span>
                        <span className={styles.paramReq}>required</span>
                      </td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>Detailed text prompt describing the desired media to be generated. Minimum length 1.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><span className={styles.paramName}>aspect_ratio</span></td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>Format of the output. Supported options: <code>1:1</code>, <code>16:9</code>, <code>9:16</code>, <code>4:3</code>, <code>21:9</code>. Default is <code>1:1</code>.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><span className={styles.paramName}>resolution</span></td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>Output resolution limit. Currently supported: <strong>{paths.resLimit}</strong>.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><span className={styles.paramName}>callback_url</span></td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>Optional. Registered webhook URL to send the terminal job state to. See Webhooks section.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><span className={styles.paramName}>metadata</span></td>
                      <td><span className={styles.paramType}>object</span></td>
                      <td>Optional. Object containing custom metadata keys and values to be returned in the webhook payload. Keys starting with <code>_</code> are stripped.</td>
                    </tr>
                  </tbody>
                </table>

                {/* Code Tabs Area */}
                <div className={styles.codeContainer}>
                  <div className={styles.codeHeader}>
                    <div className={styles.codeTabs}>
                      <button className={`${styles.codeTab} ${activeTab === 'curl' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('curl')}>cURL</button>
                      <button className={`${styles.codeTab} ${activeTab === 'python' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('python')}>Python</button>
                      <button className={`${styles.codeTab} ${activeTab === 'node' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('node')}>Node.js</button>
                    </div>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(codeSnippets[activeTab].gen)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>
                    {codeSnippets[activeTab].gen}
                  </pre>
                </div>

                <h4 className={styles.groupTitle} style={{ marginTop: '16px' }}>Response Example</h4>
                <div className={styles.codeContainer} style={{ marginTop: '4px' }}>
                  <pre className={styles.codePre}>
{`{
  "job_id": "0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55",
  "status": "queued",
  "status_url": "/api/v1/jobs/0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55"
}`}
                  </pre>
                </div>
              </section>

              {/* 5. Image-to-Image (URL) */}
              <section id="api-i2i" className={styles.section}>
                <h2 className={styles.sectionTitle}>Image-to-Image ({paths.modelName})</h2>
                <p className={styles.paragraph}>
                  Generate an output image using 1 to 14 input source image URLs and a modifying text prompt instruction.
                </p>
                
                <div className={styles.endpointHeader}>
                  <span className={`${styles.methodBadge} ${styles.methodPost}`}>POST</span>
                  <span className={styles.endpointPath}>{paths.urlPath}</span>
                </div>

                {/* Params Table */}
                <table className={styles.paramsTable}>
                  <thead className={styles.tableHeader}>
                    <tr>
                      <th>Parameter</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={styles.tableRow}>
                      <td>
                        <span className={styles.paramName}>model</span>
                        <span className={styles.paramReq}>required</span>
                      </td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>The model to use: <code>{paths.modelName}</code>.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td>
                        <span className={styles.paramName}>prompt</span>
                        <span className={styles.paramReq}>required</span>
                      </td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>Modifying prompt. Minimum length 1.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td>
                        <span className={styles.paramName}>input_images_urls</span>
                        <span className={styles.paramReq}>required</span>
                      </td>
                      <td><span className={styles.paramType}>string[]</span></td>
                      <td>Array containing 1 to 14 image URLs. Must start with <code>http://</code> or <code>https://</code>. Total file size must not exceed 200 MB.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><span className={styles.paramName}>aspect_ratio</span></td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>Supported aspect ratios or <code>auto</code> (uses the exact aspect ratio of the first input image). Default is <code>auto</code>.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><span className={styles.paramName}>resolution</span></td>
                      <td><span className={styles.paramType}>string</span></td>
                      <td>Output resolution limit. Supported: <strong>{paths.resLimit}</strong>.</td>
                    </tr>
                  </tbody>
                </table>

                {/* Code Tabs Area */}
                <div className={styles.codeContainer}>
                  <div className={styles.codeHeader}>
                    <div className={styles.codeTabs}>
                      <button className={`${styles.codeTab} ${activeTab === 'curl' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('curl')}>cURL</button>
                      <button className={`${styles.codeTab} ${activeTab === 'python' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('python')}>Python</button>
                      <button className={`${styles.codeTab} ${activeTab === 'node' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('node')}>Node.js</button>
                    </div>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(codeSnippets[activeTab].i2i)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>
                    {codeSnippets[activeTab].i2i}
                  </pre>
                </div>
              </section>

              {/* 6. Retrieve Jobs */}
              <section id="api-jobs" className={styles.section}>
                <h2 className={styles.sectionTitle}>Retrieve Job Status</h2>
                <p className={styles.paragraph}>
                  Retrieve the status and final assets of an asynchronous request. Poll this endpoint until <code>status</code> is <code>done</code> or <code>failed</code>.
                </p>

                <div className={styles.endpointHeader}>
                  <span className={`${styles.methodBadge} ${styles.methodGet}`}>GET</span>
                  <span className={styles.endpointPath}>/v1/jobs/:id</span>
                </div>

                <div className={styles.codeContainer}>
                  <div className={styles.codeHeader}>
                    <div className={styles.codeTabs}>
                      <button className={`${styles.codeTab} ${activeTab === 'curl' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('curl')}>cURL</button>
                      <button className={`${styles.codeTab} ${activeTab === 'python' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('python')}>Python</button>
                      <button className={`${styles.codeTab} ${activeTab === 'node' ? styles.codeTabActive : ''}`} onClick={() => setActiveTab('node')}>Node.js</button>
                    </div>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(codeSnippets[activeTab].poll)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>
                    {codeSnippets[activeTab].poll}
                  </pre>
                </div>

                <h4 className={styles.groupTitle} style={{ marginTop: '16px' }}>Response Example (Done)</h4>
                <div className={styles.codeContainer} style={{ marginTop: '4px' }}>
                  <pre className={styles.codePre}>
{`{
  "job_id": "0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55",
  "status": "done",
  "created_at": "2026-06-11T12:00:00Z",
  "started_at": "2026-06-11T12:00:01Z",
  "finished_at": "2026-06-11T12:00:09Z",
  "result": {
    "image_url": "https://api.puzzle.team/results/0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55.webp?sig=..."
  },
  "error": null
}`}
                  </pre>
                </div>
              </section>

              {/* 7. Concepts: Webhooks */}
              <section id="concepts-webhooks" className={styles.section}>
                <h2 className={styles.sectionTitle}>Webhooks</h2>
                <p className={styles.paragraph}>
                  Instead of continuously polling, you can configure Webhooks in your web panel. When a job reaches a terminal state (<code>done</code> or <code>failed</code>), Puzzle will perform a <code>POST</code> request with JSON body to your registered listener URL.
                </p>
                <p className={styles.paragraph}>
                  Every webhook delivery is signed with HMAC-SHA256 signature in the <code>X-Signature</code> header.
                </p>
                <h4 className={styles.groupTitle}>Webhook Payload Example</h4>
                <div className={styles.codeContainer} style={{ marginTop: '4px' }}>
                  <pre className={styles.codePre}>
{`{
  "job_id": "0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55",
  "status": "done",
  "result": {
    "image_url": "https://api.puzzle.team/results/0193a7f2-1c4a-7e0b-9b3a-2f1d8c6e4a55.webp?sig=..."
  },
  "error": null,
  "metadata": {
    "order_id": "abc-123"
  }
}`}
                  </pre>
                </div>
                <h4 className={styles.groupTitle} style={{ marginTop: '12px' }}>Verify the Signature</h4>
                <p className={styles.paragraph}>
                  The signature is calculated as <code>{'HMAC-SHA256("{X-Timestamp}.{body}", secret)'}</code> where <code>body</code> is the JSON payload serialized with keys sorted alphabetically and all whitespaces removed.
                </p>
              </section>

              {/* 8. Concepts: Errors & Statuses */}
              <section id="concepts-errors" className={styles.section}>
                <h2 className={styles.sectionTitle}>Errors & Statuses</h2>
                <p className={styles.paragraph}>
                  Here are the HTTP status codes returned by the Puzzle API:
                </p>
                <table className={styles.paramsTable}>
                  <thead className={styles.tableHeader}>
                    <tr>
                      <th>HTTP Code</th>
                      <th>Error Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={styles.tableRow}>
                      <td><code>401</code></td>
                      <td>Unauthorized</td>
                      <td>Missing or invalid <code>Authorization: Bearer</code> header API key.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><code>402</code></td>
                      <td>Payment Required</td>
                      <td>Available balance is insufficient to create the generation job.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><code>403</code></td>
                      <td>Forbidden</td>
                      <td>The requested resource, model, or action is disabled for this key.</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><code>422</code></td>
                      <td>Unprocessable Entity</td>
                      <td>Validation error (invalid parameters, missing prompt, etc.).</td>
                    </tr>
                    <tr className={styles.tableRow}>
                      <td><code>503</code></td>
                      <td>Service Unavailable</td>
                      <td>GPU clusters are overloaded. Re-submit request in a few seconds.</td>
                    </tr>
                  </tbody>
                </table>
              </section>

              {/* 9. SDK Compatibility */}
              <section id="gemini-sdk" className={styles.section}>
                <h2 className={styles.sectionTitle}>Gemini SDK Compatibility</h2>
                <p className={styles.paragraph}>
                  Because Puzzle implements the identical REST interface and schemas as standard Google Gemini API models, you do not need to install any custom libraries or refactor your systems. Just instantiate the official Google Gemini SDK and set the <code>base_url</code> parameter to point to Puzzle.
                </p>

                <h3 className={styles.subSectionTitle}>1. Install and Configure</h3>
                <div className={styles.codeContainer} style={{ marginBottom: '16px' }}>
                  <div className={styles.codeHeader}>
                    <span className={styles.groupTitle}>Install SDK</span>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(sdkPythonSetup)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>{sdkPythonSetup}</pre>
                </div>

                <div className={styles.codeContainer} style={{ marginBottom: '16px' }}>
                  <div className={styles.codeHeader}>
                    <span className={styles.groupTitle}>Initialize Client (Python)</span>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(sdkPythonInit)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>{sdkPythonInit}</pre>
                </div>

                <h3 className={styles.subSectionTitle}>2. Text-to-Image Generation</h3>
                <div className={styles.codeContainer} style={{ marginBottom: '16px' }}>
                  <div className={styles.codeHeader}>
                    <span className={styles.groupTitle}>Text-to-Image (Python)</span>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(sdkPythonT2I)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>{sdkPythonT2I}</pre>
                </div>

                <h3 className={styles.subSectionTitle}>3. Image-to-Image Editing</h3>
                <div className={styles.codeContainer} style={{ marginBottom: '16px' }}>
                  <div className={styles.codeHeader}>
                    <span className={styles.groupTitle}>Image-to-Image (Python)</span>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(sdkPythonI2I)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>{sdkPythonI2I}</pre>
                </div>

                <h3 className={styles.subSectionTitle}>4. Streaming Media Chunks</h3>
                <div className={styles.codeContainer}>
                  <div className={styles.codeHeader}>
                    <span className={styles.groupTitle}>Streaming Output (Python)</span>
                    <button className={styles.copyBtn} onClick={() => copyToClipboard(sdkPythonStream)}>Copy</button>
                  </div>
                  <pre className={styles.codePre}>{sdkPythonStream}</pre>
                </div>
              </section>

              {/* 10. Playground */}
              <section id="playground" className={styles.section}>
                <h2 className={styles.sectionTitle}>Interactive Playground</h2>
                <p className={styles.paragraph}>
                  Test our inference pipeline live. Write a prompt below to simulate a request to the Puzzle API and view both the asynchronous response progression and the final generated media.
                </p>

                {/* Sandbox Console */}
                <div className={styles.playgroundCard}>
                  <h3 className={styles.playgroundTitle}>
                    <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isLoading ? '#5EEAD4' : '#84E0F7' }}></span>
                    API Request Sandbox
                  </h3>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Model</label>
                    <select className={styles.select} value={model} onChange={(e) => setModel(e.target.value)} disabled={isLoading}>
                      <option value="nano-banana-v1">nano-banana-v1 (optimized image)</option>
                      <option value="veo-v2">veo-v2 (cinematic video / image)</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Prompt</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      value={prompt} 
                      onChange={(e) => setPrompt(e.target.value)} 
                      placeholder="Describe what to generate..."
                      disabled={isLoading}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Aspect Ratio</label>
                    <select className={styles.select} value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)} disabled={isLoading}>
                      <option value="1:1">1:1 Square</option>
                      <option value="16:9">16:9 Landscape</option>
                      <option value="9:16">9:16 Portrait</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Resolution</label>
                    <select className={styles.select} value={resolution} onChange={(e) => setResolution(e.target.value)} disabled={isLoading}>
                      <option value="1K">1K (Standard)</option>
                      <option value="2K">2K (HD)</option>
                      <option value="4K">4K (UHD)</option>
                      <option value="720p">720p (Video)</option>
                      <option value="1080p">1080p (FHD Video)</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Callback URL (Webhook)</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      value={callbackUrl} 
                      onChange={(e) => setCallbackUrl(e.target.value)} 
                      placeholder="https://yourdomain.com/webhook"
                      disabled={isLoading}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Metadata (JSON)</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      value={metadataInput} 
                      onChange={(e) => setMetadataInput(e.target.value)} 
                      placeholder='{"key": "value"}'
                      disabled={isLoading}
                    />
                  </div>

                  <button className={styles.submitBtn} onClick={handleGenerate} disabled={isLoading || !prompt.trim()}>
                    {isLoading ? 'Processing Inferences...' : 'Send Test Request'}
                  </button>

                  {/* Progress Indicator */}
                  {isLoading && (
                    <div className={styles.loaderBarContainer}>
                      <div className={styles.loaderBar} style={{ width: `${progress}%` }}></div>
                    </div>
                  )}

                  {/* Outputs Wrapper */}
                  <div className={styles.resultWrapper}>
                    <div>
                      <label className={styles.label}>JSON Response</label>
                      <pre className={styles.jsonResponse}>
                        {responseJson}
                      </pre>
                    </div>

                    <div>
                      <label className={styles.label}>Generated Result</label>
                      <div className={styles.mediaResult} style={{ height: '250px' }}>
                        {!mediaResult ? (
                          <span className={styles.mediaPlaceholder}>
                            {isLoading ? 'Generating media content...' : 'Awaiting request execution'}
                          </span>
                        ) : mediaResult === 'video' ? (
                          <video 
                            className={styles.generatedMedia} 
                            src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" 
                            autoPlay 
                            loop 
                            muted 
                            playsInline
                          />
                        ) : (
                          <img 
                            className={styles.generatedMedia} 
                            src="/ipad_backgroud.webp" 
                            alt="Simulated generation output" 
                          />
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </section>
            </>
          ) : (
            /* v2 Coming Soon Section */
            <section id="coming-soon" className={styles.comingSoonSection} ref={comingSoonRef}>
              {/* Background & Tablet container */}
              <div className={styles.comingSoonBgContainer}>
                {/* Background Image */}
                <img
                  src="/ipad_backgroud.webp"
                  alt="iPad Background"
                  className={styles.comingSoonBgImage}
                />

                {/* Tablet Mockup */}
                <div className={styles.comingSoonIpadWrapper}>
                  <img
                    src="/Ipad.webp"
                    alt="iPad Mockup"
                    className={styles.comingSoonIpadImage}
                  />
                  {/* Screen Area containing the Logo */}
                  <div className={styles.comingSoonScreenArea}>
                    <div className={styles.comingSoonLogoWrapper}>
                      <AnimatedLogo hoverTargetRef={comingSoonRef} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlay Glass Cards */}
              <div className={styles.comingSoonOverlay}>
                <div style={{ zIndex: 3 }}>
                  <h1 className={styles.comingSoonTitle}>v2 Preview Features</h1>
                  <p className={styles.comingSoonSubtitle}>
                    We are actively testing the next generation of our inference pipelines.
                  </p>
                </div>

                <div className={styles.comingSoonGrid}>
                  {/* Card 1 */}
                  <div className={styles.comingSoonCard}>
                    <span className={styles.comingSoonBadge}>COMING SOON</span>
                    <h3>Omni Multimodal Chat</h3>
                    <p>Realtime multimodal chat compatible with gemini-2.5-flash and omini-v1. Supports streaming audio and video.</p>
                  </div>

                  {/* Card 2 */}
                  <div className={styles.comingSoonCard}>
                    <span className={styles.comingSoonBadge}>COMING SOON</span>
                    <h3>3D Mesh Generation</h3>
                    <p>Generative 3D pipeline to render detailed OBJ, glTF or USDZ 3D models straight from flat images.</p>
                  </div>

                  {/* Card 3 */}
                  <div className={styles.comingSoonCard}>
                    <span className={styles.comingSoonBadge}>COMING SOON</span>
                    <h3>8K Cinematic Video</h3>
                    <p>Top-tier cinematic rendering pipeline on custom GPU clusters. Outputs pristine 8K footage with HDR.</p>
                  </div>
                </div>
              </div>
            </section>
          )}

        </main>
      </div>
    </div>
  );
}
