// @ts-nocheck

import { readVideoFileAsBuffer } from '@dream-team-horns-and-hooves/core';

import { resources, addMediaResource } from '../store';

const supportedFileTypes = {
    videoMp4: 'video/mp4',
};

interface ResourcesItem {}

const ResourcesItem = props => {
    const { name, meta, vFrames, aFrames } = props.resource;
    const { audio, video } = meta;

    return (
        <li>
            <div>
                Name: {name} | has video: {Boolean(video).toString()} | has audio: {Boolean(audio).toString()}
            </div>
            <div>
                video frames length: <span style={{ color: 'red' }}>{vFrames.length}</span>
                {' | '}
                audio frames length: <span style={{ color: 'red' }}>{aFrames.length}</span>
            </div>
        </li>
    );
};

export function App() {
    const handleInputChange = async (event: any) => {
        const file = event.target.files[0];

        if (file.type === supportedFileTypes.videoMp4) {
            const buffer = await readVideoFileAsBuffer(file as File);
            addMediaResource(file.name, buffer as ArrayBuffer);

            event.target.value = null;
        }
    };

    const values = Object.values(resources.value);

    return (
        <section>
            <header className="header">
                <span className="logo">ClipCraft</span>
            </header>
            <main>
                <div className="input-section">
                    <input type="file" onChange={handleInputChange} />
                </div>
                <ul className="resources">
                    {values.map((resource: any, idx: number) => {
                        return <ResourcesItem key={idx} resource={resource} />;
                    })}
                </ul>
            </main>
        </section>
    );
}
