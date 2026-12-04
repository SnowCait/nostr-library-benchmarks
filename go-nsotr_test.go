package main

import (
	"testing"

	"fiatjaf.com/nostr"
)

func BenchmarkGeneratePrivateKey(b *testing.B) {
	for range b.N {
		nostr.Generate()
	}
}

func BenchmarkGetPublicKey(b *testing.B) {
	seckey := nostr.Generate()

	b.ResetTimer()

	for range b.N {
		seckey.Public()
	}
}

func BenchmarkSign(b *testing.B) {
	seckey := nostr.Generate()

	b.ResetTimer()

	for range b.N {
		ev := nostr.Event{
			Kind:      nostr.KindTextNote,
			Tags:      nil,
			Content:   "",
			CreatedAt: 0,
		}
		ev.Sign(seckey)
	}
}

func BenchmarkVerify(b *testing.B) {
	seckey := nostr.Generate()
	ev := nostr.Event{
		Kind:      nostr.KindTextNote,
		Tags:      nil,
		Content:   "",
		CreatedAt: 0,
	}
	ev.Sign(seckey)

	b.ResetTimer()

	for range b.N {
		ev.VerifySignature()
	}
}
