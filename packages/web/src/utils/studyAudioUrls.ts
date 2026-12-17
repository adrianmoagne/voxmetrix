// These links were distributed in the usability study PDF. TinyURL blocks cross-origin
// fetch on the redirect, so use the verified files directly for Web Audio decoding.
// Match only the published links. Leave other experiments and their saved data untouched.
const studyAudioFiles = new Map([
	["https://tinyurl.com/67b3hefu", "gt_0001_mefzbk.flac"],
	["https://tinyurl.com/4vuju923", "chatterbox_0001_sxv8eb.flac"],
	["https://tinyurl.com/4sz8z732", "orpheus_random_0001_r6mbhd.flac"],
	["https://tinyurl.com/y7p92yds", "gt_0002_cknqc4.flac"],
	["https://tinyurl.com/52j75yus", "chatterbox_0002_e6f3ld.flac"],
	["https://tinyurl.com/2uzpbe99", "orpheus_random_0002_qpsh7f.flac"],
	["https://tinyurl.com/2hv6zzkt", "gt_0017_vn4uic.flac"],
	["https://tinyurl.com/2du72ea7", "chatterbox_0017_x7cyku.flac"],
	["https://tinyurl.com/mry75ntf", "orpheus_random_0017_hjtrfi.flac"],
	["https://tinyurl.com/juktd79z", "gt_0001_mefzbk.flac"],
]);

export const resolveStudyAudioUrl = (src: string): string => {
	const file = studyAudioFiles.get(src.trim());
	return file ? `https://res.cloudinary.com/dksemmwll/video/upload/${file}` : src;
};
