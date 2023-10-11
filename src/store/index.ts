import { MediaDecoder } from '@dream-team-horns-and-hooves/core';
import { signal, computed } from '@preact/signals';

export class VideoResource {
    mediaProcessor: MediaDecoder;

    addVideoFrames: any;
    addAudioFrames: any;

    constructor(opts: any) {
        const { target, addVideoFrames, addAudioFrames } = opts;

        this.mediaProcessor = new MediaDecoder({
            target: target,
        });

        this.addVideoFrames = addVideoFrames;
        this.addAudioFrames = addAudioFrames;
    }

    async process() {
        const info = await this.mediaProcessor.getMediaInfo();

        this.mediaProcessor.onReadyVideoFrames((result: any) => this.addVideoFrames(result.value));
        this.mediaProcessor.onReadyAudioFrames((result: any) => this.addAudioFrames(result.value));

        this.mediaProcessor.processMedia();

        return info;
    }
}

let globalIdx = 1;

export const resources = signal<any>({});

export const addMediaResource = async (name: string, buffer: ArrayBuffer) => {
    const id = globalIdx;

    const resource = new VideoResource({
        target: buffer,
        addVideoFrames: (chunk: any) => {
            const current = resources.value[id];
            const currentFrames = current.vFrames;

            const updatedFrames = currentFrames.concat(chunk);
            const updatedResource = Object.assign(current, { vFrames: updatedFrames });

            resources.value = Object.assign({}, resources.value, { [id]: updatedResource });
        },
        addAudioFrames: (chunk: any) => {
            const current = resources.value[id];
            const currentFrames = current.aFrames;

            const updatedFrames = currentFrames.concat(chunk);
            const updatedResource = Object.assign(current, { aFrames: updatedFrames });

            resources.value = Object.assign({}, resources.value, { [id]: updatedResource });
        },
    });

    const info = await resource.process();
    const extra = {
        name,
        vFrames: [],
        aFrames: [],
        meta: info,
    };

    resources.value = Object.assign({}, resources.value, { [id]: extra });

    globalIdx += 1;
};
