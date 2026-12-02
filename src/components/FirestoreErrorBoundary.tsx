import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface FirestoreErrorBoundaryProps {
  children: ReactNode;
}

interface FirestoreErrorBoundaryState {
  hasError: boolean;
}

export class FirestoreErrorBoundary extends Component<
  FirestoreErrorBoundaryProps,
  FirestoreErrorBoundaryState
> {
  state: FirestoreErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): FirestoreErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Testimonials section error boundary caught:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <section id="testimoni" className="bg-[#FAFAFA] py-16 md:py-24 border-t border-[#E5E5E5]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-8 space-y-4">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h2 className="font-sans text-xl font-semibold text-[#0A0A0A]">
                Layanan Testimoni Sedang Menyesuaikan Koneksi
              </h2>
              <p className="text-sm text-[#525252] leading-relaxed">
                Terjadi kendala saat menghubungkan ke database testimoni. Silakan coba muat ulang
                bagian ini.
              </p>
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0A0A0A] bg-white border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] rounded-md transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Muat Ulang Bagian Testimoni</span>
              </button>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
