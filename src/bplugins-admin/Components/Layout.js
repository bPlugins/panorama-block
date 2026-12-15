import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

import Header from '../../../../bpl-tools/Admin/Header/Base';
import Button from '../../../../bpl-tools/Components/Button/Button';

const navigation = [
	{ name: __('Welcome', 'panorama-block'), href: '/welcome' },
	{ name: __('Demos', 'panorama-block'), href: '/demos' },
	{ name: __('Settings', 'panorama-block'), href: '/settings' }
];

const Layout = (props) => {
	const location = useLocation();
	const { displayOurPlugins, pages } = props;

	return <div className='bPlDashboard'>
		<Header {...props} buttons={<>
			{displayOurPlugins && <Link className='linkButton' to='/our-plugins'>{__('Our Plugins', 'panorama-block')}</Link>}

			<Button className='upgrade' href={pages?.landing} target='_blank' rel='noopener noreferrer'>
				{__('Get Panorama Viewer', 'panorama-block')}
			</Button>
		</>}>
			<nav className='bPlDashboardNav'>
				{navigation.map((item, index) => <Link
					key={index}
					to={item.href}
					className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
				>
					{item.name}
				</Link>)}
			</nav>
		</Header>

		<main className='bPlDashboardMain'>
			<Outlet />
		</main>
	</div>;
};
export default Layout;
