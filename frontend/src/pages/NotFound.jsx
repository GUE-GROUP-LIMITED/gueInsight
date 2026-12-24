import { Link } from 'react-router-dom';
import PublicHeader from '../components/PublicHeader';
import './NotFound.css';

const NotFound = () => (
	<>
		<PublicHeader
			featureTo="/#features"
			howTo="/#how"
			whoTo="/#who"
			pricingTo="/#pricing"
			trialLabel="View Plans"
			trialTo="/subscription"
		/>
		<main className="not-found" aria-labelledby="not-found-title">
			<section className="not-found__card">
				<p className="not-found__eyebrow">404 · Page not found</p>
				<h1 id="not-found-title">Page not found.<br /><span>Let&apos;s get you back on track.</span></h1>
				<p className="not-found__description">
					The page you&apos;re looking for doesn&apos;t exist or may have moved. Explore GueInsight or return to your dashboard.
				</p>
				<div className="not-found__actions">
					<Link to="/" className="not-found__primary-action">Go home</Link>
					<Link to="/dashboard" className="not-found__secondary-action">Open dashboard</Link>
				</div>
			</section>
		</main>
	</>
);

export default NotFound;
