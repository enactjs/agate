import MediaPlayer from '../../../../MediaPlayer';

import tone1 from '../../../audio/tone1.wav';
import tone2 from '../../../audio/tone2.wav';
import tone3 from '../../../audio/tone3.wav';

const audioFiles = [tone1, tone2, tone3];

const children = audioFiles.map((audioFile, index) => (<source key={index} src={audioFile} type="audio/wav" />));

const MediaPlayerTests = [
	<MediaPlayer>
		{children}
	</MediaPlayer>,
	<MediaPlayer disabled>
		{children}
	</MediaPlayer>,
	<MediaPlayer paused>
		{children}
	</MediaPlayer>,
	<MediaPlayer shuffle>
		{children}
	</MediaPlayer>,
	<MediaPlayer type="tiny">
		{children}
	</MediaPlayer>,
	<MediaPlayer disabled type="tiny">
		{children}
	</MediaPlayer>,
	<MediaPlayer paused type="tiny">
		{children}
	</MediaPlayer>
];

export default MediaPlayerTests;
