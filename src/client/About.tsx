import {type JSX} from 'react';
import {Link} from 'react-router';

export const About = (): JSX.Element => (
	<div>
		<h1>About Page</h1>
		<p>This is the about page.</p>
		<Link to="/">Go back to Home</Link>
	</div>
);
