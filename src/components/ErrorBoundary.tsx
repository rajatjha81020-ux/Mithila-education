import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = error.message || 'कुछ तकनीकी त्रुटि हुई है।';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed?.error) {
        readable = `डेटा संचालन में त्रुटि (${parsed.operationType || 'operation'}): ${parsed.error}`;
      }
    } catch {
      // keep raw message
    }
    return { hasError: true, message: readable };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF6EC] flex items-center justify-center p-6">
          <div className="mn-card max-w-lg w-full p-8 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl mn-logo-gradient text-white font-extrabold flex items-center justify-center text-lg">
              MN
            </div>
            <h1 className="text-xl font-extrabold text-[#26306B] mb-2">
              पोर्टल लोड करने में समस्या आई
            </h1>
            <p className="text-sm text-[#6B6478] mb-5">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-[#B8322A] text-white font-bold text-sm hover:bg-[#9c2821] transition cursor-pointer"
            >
              पेज रीफ्रेश करें
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
