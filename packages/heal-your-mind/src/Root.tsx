import React from 'react';
import {Composition, Folder} from 'remotion';
import {Scene1DeletingTheApp} from './scenes/Scene1DeletingTheApp';

export const RemotionRoot: React.FC = () => {
	return (
		<Folder name="IHealYourMind">
			<Composition
				id="Scene1DeletingTheApp"
				component={Scene1DeletingTheApp}
				durationInFrames={150}
				fps={30}
				width={1080}
				height={1920}
			/>
		</Folder>
	);
};
