#![feature(test)]

extern crate test;

fn main() {}

#[cfg(test)]
mod tests {
    use nostr::{
        event::{EventBuilder, FinalizeEvent, Kind},
        key::{Keys, SecretKey},
        types::Timestamp,
    };
    use test::Bencher;

    #[bench]
    fn bench_generate(b: &mut Bencher) {
        b.iter(|| Keys::generate());
    }

    #[bench]
    fn bench_secret_key_generate(b: &mut Bencher) {
        b.iter(SecretKey::generate);
    }

    #[bench]
    fn bench_keys_new(b: &mut Bencher) {
        let secret_key = SecretKey::generate();
        b.iter(|| Keys::new(secret_key.clone()));
    }

    #[bench]
    fn bench_finalize(b: &mut Bencher) {
        let keys = Keys::generate();
        b.iter(|| {
            EventBuilder::new(Kind::TextNote, "")
                .custom_created_at(Timestamp::from_secs(1))
                .finalize(&keys)
        });
    }

    #[bench]
    fn bench_verify(b: &mut Bencher) -> Result<(), Box<dyn std::error::Error>> {
        let keys = Keys::generate();
        let event = EventBuilder::new(Kind::TextNote, "")
            .custom_created_at(Timestamp::from_secs(1))
            .finalize(&keys)?;
        b.iter(|| event.verify());
        Ok(())
    }
}
