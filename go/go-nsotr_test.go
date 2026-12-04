package main

import (
	"testing"

	"fiatjaf.com/nostr"
)

func BenchmarkGeneratePrivateKey(b *testing.B) {
	for b.Loop() {
		nostr.Generate()
	}
}

func BenchmarkGetPublicKey(b *testing.B) {
	seckey := nostr.Generate()

	for b.Loop() {
		seckey.Public()
	}
}

func BenchmarkSign(b *testing.B) {
	seckey := nostr.Generate()

	for b.Loop() {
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

	for b.Loop() {
		ev.VerifySignature()
	}
}
