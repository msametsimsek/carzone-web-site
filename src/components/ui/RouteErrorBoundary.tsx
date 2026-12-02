import { Component, type ReactNode } from 'react';
import { Link } from 'react-router';
import './page-status.css';

type Props = { children: ReactNode; resetKey: string };
type State = { failed: boolean };

export default class RouteErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidUpdate(previous: Props) {
    if (previous.resetKey !== this.props.resetKey && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <section className="cz-page-status" role="alert">
      <p className="cz-page-status-kicker">CARZONE LUXURY GARAGE</p>
      <h1>Sayfa yüklenemedi.</h1>
      <p>Bağlantınızı kontrol edip yeniden deneyebilirsiniz.</p>
      <div className="cz-page-status-actions">
        <button type="button" className="button-primary" onClick={() => window.location.reload()}>Yeniden dene</button>
        <Link to="/">Ana sayfaya dön</Link>
      </div>
    </section>;
  }
}
