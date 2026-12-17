import { __ } from '@wordpress/i18n';

import '../../../../bpl-tools/Admin/Welcome/style.scss';
import '../../../../bpl-tools/Admin/Welcome/ProAds/style.scss';
import Overview from '../../../../bpl-tools/Admin/Welcome/Overview/Base';
import GettingStarted from '../../../../bpl-tools/Admin/Welcome/GettingStarted';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import Info from '../../../../bpl-tools/Admin/Welcome/Info';
import Button from '../../../../bpl-tools/Components/Button/Button';
import { checkIcon } from '../../../../bpl-tools/Admin/utils/icons';

// A plain box about Panorama Viewer, the full panorama plugin from bPlugins. The link opens in a new tab.
const MoreAds = ({ pages, moreFeatures }) => <div className='bPlDashboardWelcomeProAds bPlDashboardCard'>
	<div className='content'>
		<h3>{__('Need virtual tours, Street View or WooCommerce?', 'panorama-block')}</h3>

		{moreFeatures?.length > 0 && <ul>
			{moreFeatures.map((f, i) => <li key={i}>
				<span>{checkIcon}</span>
				{f}
			</li>)}
		</ul>}

		<Button href={pages?.landing} target='_blank' rel='noopener noreferrer'>{__('See Panorama Viewer', 'panorama-block')}</Button>
	</div>
</div>;

const Welcome = (props) => {
	const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
	const hasTabs = gettingStarted?.tabs?.length > 0;

	return <div className='bPlDashboardWelcome'>
		<div className={`heroRow ${hasTabs ? '' : 'singleCol'}`}>
			<Overview {...props} upgradeLink={<a className='ghostBtn' href={pages?.landing} target='_blank' rel='noopener noreferrer'>
				{__('Get Panorama Viewer', 'panorama-block')}
			</a>} />

			{hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
		</div>

		<div className='contentRow'>
			<Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

			<MoreAds {...props} />
		</div>

		<Info {...props} />
	</div>;
};
export default Welcome;
