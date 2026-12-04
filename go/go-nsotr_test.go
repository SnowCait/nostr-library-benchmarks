package main

import (
	"testing"

	"fiatjaf.com/nostr"
)

func BenchmarkGenerate(b *testing.B) {
	for b.Loop() {
		nostr.Generate()
	}
}

func BenchmarkPublic(b *testing.B) {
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
			Tags:      nostr.Tags{},
			Content:   "",
			CreatedAt: 1,
		}
		ev.Sign(seckey)
	}
}

func BenchmarkVerifySignature(b *testing.B) {
	seckey := nostr.Generate()
	ev := nostr.Event{
		Kind:      nostr.KindTextNote,
		Tags:      nostr.Tags{},
		Content:   "",
		CreatedAt: 1,
	}
	ev.Sign(seckey)

	for b.Loop() {
		ev.VerifySignature()
	}
}
