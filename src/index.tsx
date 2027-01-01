import React, { render } from 'preact/compat';
import { App } from '@client/app';

import '@client/global/styles.css';

const root = document.getElementById('app');

if (root) {
    render(<App />, root);
}
