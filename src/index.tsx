import { render } from 'preact';
import { signal } from '@preact/signals';
import { FileController } from '@dream-team-horns-and-hooves/core';

import './style.css';

const count = signal(0);

export const App = () => {
    return <div>App</div>;
};

render(<App />, document.getElementById('app')!);

